"use client";
import { useForm } from "react-hook-form";
import { Inputs } from "../../types";
import TextInput from "./inputs/textInput/UItext";
import DaysLeft from "./inputs/calenderInput/calender";
import SubmitButton from "../UI/buttons/submitButton";
import TaskHours from "./inputs/taskHours/taskHours";


export default function NewTaskForm() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    
    formState: { errors , isValid , isSubmitting }
  } = useForm<Inputs>({mode: "onBlur"});

  const onSubmit = (data: Inputs) => {
    console.log(data); 
     
  };

  return (
    <form name="newTaskForm" onSubmit={handleSubmit(onSubmit)}>

        <div className="title   
                        flex
                        justify-between
                        mb-[5vh]">

                  <h2 className="font-bold text-1xl ">ADD NEW TASK</h2>
                   <button type="reset" className=" cursor-alias" onClick={() => reset()} >clear all</button>
        </div>

   
      <label > Task name </label>
      <TextInput register={register} errors={errors} />
      
      <label > Deadline Date </label>
      <DaysLeft control={control} errors={errors} />

      <label > Task Hours </label>
      <TaskHours register={register} errors={errors}/>


      <SubmitButton  isValid={isValid} isSubmitting={isSubmitting} />

      
    </form>
  );
}
