import { useEffect, useState } from "react";

import type { SelectListMultiProps } from "@fdir-react/components/inputs/SelectList/SelectListUtils.ts";

import { CheckboxGroup } from "@fdir-react/components/inputs";
import clsx from "clsx";

/**
 * ### Retningslinjer for lukket liste
 * Disse listene brukes som oftest som en del av et nedtrekksvalg, men har
 * potensielt sett flere bruksområder. Hovedregel for disse listene er at de
 * skal ligge innenfor en kontainer med 12 pikser padding i alle kanter. Det
 * skal være 4 piksler mellom hvert listeelement. Kontaineren bruker Shadow Large.
 *
 * For flervalg gjelder de definerte stilene både for når elementet ikke er valg men også for
 * når elementet er valgt, ergo har valgt listelement samme hover, focus og disabled
 * states som hvis listeelementet ikke skulle være valgt.
 */

export function SelectListMulti(props: SelectListMultiProps) {
  const {
    className,
    isClosed,
    shouldOverlapElements,
    items,
    onSelect,
    initialSelectedItems,
    onStateChange,
    isTabs,
  } = props;

  const [, setSelectedItems] = useState<string[]>(initialSelectedItems ?? []);

  const [isSelectListClosed, setSelectListClosed] = useState<boolean>(isClosed || true);

  useEffect(() => {
    setSelectListClosed(isClosed || false);
  }, [isClosed]);

  const rootClassName = "fdir-select-list";
  const classes = clsx(
    rootClassName,
    { "fdir-select-list--closed": isSelectListClosed },
    { "fdir-select-list--overlap": shouldOverlapElements },
    className,
  );

  const handleClick = (key: string) => {
    setSelectedItems((prev) => {
      let newVal = prev.includes(key) ? prev.filter((v) => v !== key) : [...prev, key];
      onSelect?.(newVal);
      return newVal;
    });
    onStateChange?.(!isSelectListClosed);
  };

  return (
    <div className={classes}>
      <ul className={`${rootClassName}__grid`} role={isTabs ? "tablist" : undefined}>
        <CheckboxGroup
          name="selectList"
          defaultValues={initialSelectedItems?.map((v) => `${v}`)}
          onChange={(e) => {
            handleClick(e.target.value);
          }}
          options={items.map((item) => ({
            key: `${item.value}`,
            value: `${item.value}`,
            label: item.label,
            disabled: item.disabled,
          }))}
        />
      </ul>
    </div>
  );
}
