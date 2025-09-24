import { isValid } from "date-fns";
import { UseFormRegister, FieldErrors, Control, FormState } from "react-hook-form";

// ALL PROJECT'S INPUTS TYPES
export type Inputs = {
    subjectName : string ;
    calenderInput : Date ; 
    subjectHours : number ;
    studyHours : number ;
}

// FOR HTML ELEMENTS PROPS
export interface HTMLElementsInputProps {
  register: UseFormRegister<Inputs>;
  errors: FieldErrors<Inputs>;
}


// CONTROL : FOR EXTERNAL ELEMENTS 
export interface ExternalElementsInputsProps {
  control: Control<Inputs>;
  errors: FieldErrors<Inputs>;
}


