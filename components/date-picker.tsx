"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Calendar } from "~/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import { cn } from "~/lib/utils";
import { type DateRange } from "react-day-picker";

// Mode tunggal
type DatePickerSingleProps = {
  mode?: "single";
  selected?: Date;
  defaultValue?: Date;
  onSelect: (date: Date | undefined) => void;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
};

// Mode range
type DatePickerRangeProps = {
  mode: "range";
  selected?: DateRange;
  defaultValue?: DateRange;
  onSelect: (range: DateRange | undefined) => void;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
};

// Union kedua mode
type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

export function DatePicker(props: DatePickerProps) {
  const {
    mode = "single",
    selected,
    defaultValue,
    onSelect,
    className,
    placeholder = "Pilih tanggal",
    disabled = false,
  } = props;

  const [open, setOpen] = useState(false);

  // Internal state untuk uncontrolled mode (ketika selected undefined tapi ada defaultValue)
  const [internalValue, setInternalValue] = useState<
    Date | DateRange | undefined
  >(defaultValue);

  const [tempRange, setTempRange] = useState<DateRange | undefined>(
    mode === "range"
      ? ((selected as DateRange) ?? (defaultValue as DateRange))
      : undefined,
  );

  // Gunakan selected jika ada (controlled), fallback ke internalValue (uncontrolled)
  const currentValue = selected ?? internalValue;

  // CRITICAL FIX: Sync internalValue dengan selected prop saat berubah dari luar (termasuk saat reset)
  useEffect(() => {
    setInternalValue(selected);
  }, [selected]);

  // Sync tempRange dengan selected prop ketika selected berubah dari luar
  useEffect(() => {
    if (mode === "range") {
      setTempRange((selected as DateRange) ?? (internalValue as DateRange));
    }
  }, [selected, internalValue, mode]);

  // Sync tempRange ketika popover dibuka
  useEffect(() => {
    if (open && mode === "range") {
      setTempRange((selected as DateRange) ?? (internalValue as DateRange));
    }
  }, [open, selected, internalValue, mode]);

  const renderLabel = () => {
    if (mode === "single") {
      const date = currentValue as Date | undefined;
      return date ? format(date, "MMM d, yyyy") : placeholder;
    }

    const range = currentValue as DateRange | undefined;
    if (!range?.from && !range?.to) return placeholder;
    if (range.from && !range.to)
      return `${format(range.from, "MMM d, yyyy")} → …`;
    if (range.from && range.to)
      return `${format(range.from, "MMM d, yyyy")} → ${format(
        range.to,
        "MMM d, yyyy",
      )}`;
    return placeholder;
  };

  // Event Handlers — spesifik tiap mode
  const handleApply = () => {
    if (mode === "range") {
      setInternalValue(tempRange);
      (onSelect as (range: DateRange | undefined) => void)(tempRange);
      setOpen(false);
    }
  };

  const handleReset = () => {
    if (mode === "range") {
      setTempRange(undefined);
      setInternalValue(undefined);
      (onSelect as (range: DateRange | undefined) => void)(undefined);
      setOpen(false);
    }
  };

  const handleSingleSelect = (date: Date | undefined) => {
    setInternalValue(date);
    (onSelect as (date: Date | undefined) => void)(date);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={
            !currentValue ||
            (mode === "range" && !(currentValue as DateRange)?.from)
          }
          disabled={disabled}
          className={cn(
            "data-[empty=true]:text-muted-foreground w-62.5 justify-start text-start font-normal",
            className,
          )}
        >
          {renderLabel()}
          <CalendarIcon className="ms-auto h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0">
        {mode === "single" ? (
          <Calendar
            mode="single"
            captionLayout="dropdown"
            selected={currentValue as Date}
            onSelect={handleSingleSelect}
            disabled={(date: Date) =>
              date > new Date() || date < new Date("1900-01-01")
            }
          />
        ) : (
          <>
            <Calendar
              mode="range"
              captionLayout="dropdown"
              selected={tempRange}
              onSelect={setTempRange}
              disabled={(date: Date) =>
                date > new Date() || date < new Date("1900-01-01")
              }
            />
            <div className="flex gap-2 border-t p-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="text-muted-foreground flex-1"
              >
                Reset
              </Button>
              <Button
                size="sm"
                className="flex-1"
                onClick={handleApply}
                disabled={!tempRange?.from}
              >
                Terapkan
              </Button>
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}
