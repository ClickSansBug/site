import { cn } from "@/utils/cn";

const priceDelays = ["delay-0", "delay-140", "delay-280"];

type OfferPriceProps = {
  price: string;
  /** The « dès » above the figure. */
  from: string;
  /** Position of the row: each figure rises a little after the previous one. */
  index: number;
  /** The prices have reached the screen: the figure rises into view. */
  seen: boolean;
  isOn: boolean;
  /** Colour of « dès » while the row is not filled with green. */
  offClassName: string;
};

/** A price in very large type whose figure rises when the prices reach the screen (home and pricing offers). */
export function OfferPrice({ price, from, index, seen, isOn, offClassName }: OfferPriceProps) {
  return (
    <span className="text-fs-offer-price block overflow-hidden font-semibold tabular-nums">
      <span
        className={cn(
          "inline-block transition-transform duration-800 ease-out-snap",
          priceDelays[index],
          !seen && "translate-y-full",
        )}
      >
        <small
          className={cn(
            "text-fs-offer-from mb-1 block font-medium tracking-normal transition-colors duration-400",
            isOn ? "text-night" : offClassName,
          )}
        >
          {from}
        </small>
        {price}
      </span>
    </span>
  );
}
