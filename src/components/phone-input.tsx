import * as React from "react";
import type { CountryCode } from "libphonenumber-js";
import { FieldContext } from "../lib/field";
import { DIAL_CODES, MAIN_COUNTRY } from "../lib/dial-codes";
import { Combobox } from "./combobox";
import { Input, type InputProps } from "./input";

/**
 * PhoneInput — a phone number with its country code.
 *
 *   <PhoneInput defaultCountry="NG" value={phone} onValueChange={setPhone} />
 *
 * `value` is the international form ("+2348012345678"), so a stored number can
 * be dialled from anywhere. People can type the local form, or paste one that
 * starts with + or 00, which also sets the country.
 *
 * The rules for each country load after the page does. Until then, or if they
 * cannot load, only the length is checked, so nobody is turned away.
 */

export interface PhoneMeta {
  /** ISO country code, or "" when none is chosen. */
  country: string;
  empty: boolean;
  /**
   * The right length for that country. Not proof that the number is in use:
   * number ranges change, and a strict check would refuse real people.
   */
  valid: boolean;
}

export interface PhoneInputProps
  extends Omit<
    InputProps,
    "type" | "value" | "defaultValue" | "inputMode" | "leftIcon" | "leftAddon"
  > {
  /** The number in international form. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, meta: PhoneMeta) => void;
  /**
   * Runs when `valid` or `empty` changes, including for a number you set
   * yourself. Use it to enable a submit button.
   */
  onValidityChange?: (meta: PhoneMeta) => void;
  /** ISO code to start on: "GB". */
  defaultCountry?: string;
  /** ISO code, when something else on the page sets it too. */
  country?: string;
  onCountryChange?: (country: string) => void;
  /** ISO codes to offer. Default: all of them. */
  countries?: string[];
  /** Language of the country names. Default: "en". */
  locale?: string;
  /** Name of the country picker. Default: "Country code". */
  countryLabel?: string;
  /**
   * Shown once someone leaves an incomplete number. Pass false to show your
   * own. `error` takes its place.
   */
  invalidMessage?: string | false;
}

interface Rules {
  parse: (text: string, country?: string) => { country?: string; number: string; national: string; valid: boolean } | null;
}

let rulesPromise: Promise<Rules | null> | undefined;
let loadedRules: Rules | null = null;

function loadRules() {
  rulesPromise ??= import("libphonenumber-js/min")
    .then(({ parsePhoneNumberFromString }): Rules => {
      loadedRules = {
        parse: (text, country) => {
          const p = parsePhoneNumberFromString(text, country as CountryCode | undefined);
          return p
            ? { country: p.country, number: p.number, national: p.formatNational(), valid: p.isPossible() }
            : null;
        },
      };
      return loadedRules;
    })
    .catch(() => {
      // Let the next field try again.
      rulesPromise = undefined;
      return null;
    });
  return rulesPromise;
}

const digitsOf = (text: string) => text.replace(/\D/g, "");
/** "00 44…" is how much of the world types "+44…". */
const isInternational = (text: string) => /^\s*(\+|00)/.test(text);
const toPlus = (text: string) => `+${digitsOf(text).replace(/^00/, "")}`;

/** Splits "+44…" on its dial code. Used until the real rules are here. */
function splitByCode(plus: string) {
  const digits = digitsOf(plus);
  for (let n = 3; n > 0; n--) {
    const country = MAIN_COUNTRY[digits.slice(0, n)];
    if (country) return { country, national: digits.slice(n) };
  }
  return null;
}

/** What the typed text means, in the chosen country. */
function read(text: string, country: string, rules: Rules | null) {
  if (!digitsOf(text)) return { value: "", valid: false };
  const full = isInternational(text);
  const parsed = rules?.parse(full ? toPlus(text) : text, country || undefined);
  if (parsed) return { value: parsed.number, valid: parsed.valid };
  const code = DIAL_CODES[country];
  const value = full
    ? toPlus(text)
    : code
      ? `+${code}${digitsOf(text).replace(/^0+/, "")}`
      : digitsOf(text);
  const length = digitsOf(value).length;
  return { value, valid: !rules && value.startsWith("+") && length >= 8 && length <= 15 };
}

/** A number in international form, as a country and the local number. */
function show(value: string, country: string, rules: Rules | null) {
  if (!isInternational(value)) return { country, text: value };
  const plus = toPlus(value);
  const parsed = rules?.parse(plus);
  const split = splitByCode(plus);
  if (parsed?.country) return { country: parsed.country, text: parsed.national };
  if (!split) return { country, text: value };
  // Keep the chosen country when it shares the dial code, as Canada and the US do.
  const same = DIAL_CODES[country] === DIAL_CODES[split.country];
  return {
    country: same ? country : split.country,
    text: parsed?.national ?? split.national,
  };
}

const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      value: valueProp,
      defaultValue = "",
      onValueChange,
      onValidityChange,
      defaultCountry = "",
      country: countryProp,
      onCountryChange,
      countries,
      locale = "en",
      countryLabel = "Country code",
      invalidMessage,
      error,
      name,
      disabled,
      onChange,
      onBlur,
      ...props
    },
    ref,
  ) => {
    const field = React.useContext(FieldContext);
    const [rules, setRules] = React.useState<Rules | null>(loadedRules);
    const [left, setLeft] = React.useState(false);
    // Null until someone chooses, so a default that arrives late still counts.
    const [picked, setPicked] = React.useState<string | null>(null);
    const [text, setText] = React.useState(valueProp ?? defaultValue);
    /** The value this text stands for. Anything else came from outside. */
    const [known, setKnown] = React.useState<string | null>(null);
    /** Someone is part-way through typing, so leave the text alone. */
    const dirty = React.useRef(false);
    const country = countryProp ?? picked ?? defaultCountry;

    React.useEffect(() => {
      let here = true;
      void loadRules().then((r) => here && r && setRules(r));
      return () => {
        here = false;
      };
    }, []);

    const choose = (next: string) => {
      if (next === country) return;
      setPicked(next);
      onCountryChange?.(next);
    };

    // A value set from outside: split it into country and number.
    const outside = valueProp ?? (known === null ? defaultValue : known);
    const [shownWith, setShownWith] = React.useState<Rules | null>(null);
    React.useEffect(() => {
      const changed = outside !== known;
      // Shown before the rules came: tidy it, unless someone is typing.
      const tidy = !changed && rules !== shownWith && !left && !dirty.current;
      if (!changed && !tidy) return;
      const next = show(outside, country, rules);
      setText(next.text);
      setKnown(outside);
      setShownWith(rules);
      if (changed) {
        setLeft(false);
        dirty.current = false;
      }
      if (next.country) choose(next.country);
      // `choose` changes on every render and only the value matters here.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [outside, known, rules]);

    const now = read(text, country, rules);
    const empty = !digitsOf(text);

    const report = (nextText: string, nextCountry: string) => {
      const next = read(nextText, nextCountry, rules);
      dirty.current = true;
      setText(nextText);
      setKnown(next.value);
      if (next.value !== outside) {
        onValueChange?.(next.value, {
          country: nextCountry,
          empty: !digitsOf(nextText),
          valid: next.valid,
        });
      }
    };

    /** Moves the country out of "+44 20…" and into the picker. */
    const takeCountry = (typed: string) => {
      const next = show(typed, country, rules);
      const offered = !countries || countries.includes(next.country);
      if (!offered || !read(typed, country, rules).valid) return false;
      choose(next.country);
      report(next.text, next.country);
      return true;
    };

    const onValidity = React.useRef(onValidityChange);
    React.useEffect(() => {
      onValidity.current = onValidityChange;
    });
    React.useEffect(() => {
      onValidity.current?.({ country, empty, valid: now.valid });
    }, [country, empty, now.valid]);

    const options = React.useMemo(() => {
      let names: Intl.DisplayNames | undefined;
      try {
        names = new Intl.DisplayNames([locale], { type: "region" });
      } catch {
        // Very old browser: the codes still work.
      }
      return (countries ?? Object.keys(DIAL_CODES))
        .filter((code) => DIAL_CODES[code])
        .map((code) => ({
          value: code,
          label: names?.of(code) ?? code,
          description: `+${DIAL_CODES[code]}`,
          keywords: [code],
        }))
        .sort((a, b) => a.label.localeCompare(b.label, locale));
    }, [countries, locale]);

    const countryName = options.find((o) => o.value === country)?.label;
    const message =
      error ??
      (left && !empty && !now.valid && invalidMessage !== false && !field?.invalid
        ? (invalidMessage ??
          (countryName
            ? `This is not a full number for ${countryName}.`
            : "Choose a country, or start the number with + and its code."))
        : undefined);

    return (
      <>
        <Input
          ref={ref}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          disabled={disabled}
          {...props}
          error={message}
          value={text}
          leftAddon={
            // The label and messages around this belong to the number.
            <FieldContext.Provider value={null}>
              <Combobox
                aria-label={
                  countryName
                    ? `${countryLabel}: ${countryName} +${DIAL_CODES[country]}`
                    : countryLabel
                }
                options={options}
                value={country}
                onValueChange={(next) => {
                  choose(next as string);
                  report(text, next as string);
                }}
                disabled={disabled}
                searchPlaceholder="Search countries"
                emptyText="No country with that name or code"
                renderTrigger={() => (
                  <span className="whitespace-nowrap tabular-nums">
                    {country ? `${country} +${DIAL_CODES[country] ?? ""}` : "Code"}
                  </span>
                )}
                className="relative -mx-3 h-full w-auto focus:z-10 rounded-l-xl rounded-r-none border-0 bg-transparent"
                contentClassName="w-72 max-w-[calc(100vw-2rem)]"
              />
            </FieldContext.Provider>
          }
          onChange={(e) => {
            onChange?.(e);
            const typed = e.target.value;
            // Pasted or filled in, not typed: rewriting mid-word is unsettling.
            const whole = typed.length - text.length > 1 && isInternational(typed);
            if (!whole || !takeCountry(typed)) report(typed, country);
          }}
          onBlur={(e) => {
            setLeft(true);
            if (isInternational(text)) takeCountry(text);
            else if (now.valid && rules) setText(show(now.value, country, rules).text);
            onBlur?.(e);
          }}
        />
        {name && <input type="hidden" name={name} value={now.value} disabled={disabled} />}
      </>
    );
  },
);
PhoneInput.displayName = "PhoneInput";

export { PhoneInput };
