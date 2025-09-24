"use client";

import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ExternalElementsInputsProps } from "../../../../types";
import { useEffect , useState} from "react";
import "../textInput/text.css";

export default function DaysLeft({ control, errors }: ExternalElementsInputsProps ) {
  const [today, setToday] = useState<Date | null>(null);
  
  useEffect( () =>
    {
      const today = new Date();
    },[]
  )
  

  return (
    <div className="flex flex-col gap-2 mb-5">
      <Controller
        name="calenderInput"
        control={control}
        rules={{ required: "Deadline date is required" }}
        render={({ field }) => {
          return (
            <>
              <DatePicker
                selected={field.value}
                onChange={(date) => field.onChange(date)}
                minDate={today ?? undefined}
                dateFormat="yyyy-MM-dd"
                className="textInput"
                placeholderText="when your task will end"
              />

              {errors.calenderInput && (
                <p className="text-red-500 text-sm">
                  {errors.calenderInput.message}
                </p>
              )}

              
            </>
          );
        }}
      />
    </div>
  );
}
