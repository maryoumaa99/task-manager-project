"use client";
import { HTMLElementsInputProps } from "../../../../types";
import "../textInput/text.css";

export default function TaskHours({ register, errors }: HTMLElementsInputProps) {
  return (
    <div className="mb-5">
      <input
        type="number"
        max={150}
        className="textInput"
        placeholder="How many hours the task will take"
        {...register("subjectHours", { required: "Task hours are required" })}
      />
      {errors.subjectHours && (
        <p className="errorUI">{errors.subjectHours.message}</p>
      )}
    </div>
  );
}
