"use client";
import { HTMLElementsInputProps } from "../../../../types";
import "./text.css";

export default function TextInput({ register, errors }: HTMLElementsInputProps) {
  return (
    <>
      <div className="mb-5">
          <input
            type="text"
            max={150}
            className="textInput"
            placeholder="type your task title"
            {...register("subjectName", { required: "Subject name is required" })}
          />
          {errors.subjectName && (
            <p className="errorUI">
              {errors.subjectName.message}
            </p>
          )}
    </div>
    </>
   
  );
}
