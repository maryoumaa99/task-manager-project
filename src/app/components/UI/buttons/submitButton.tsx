// SubmitButton.tsx
import "./submitButton.css";

type SubmitButtonProps = {
  isValid: boolean;
  isSubmitting: boolean;
};

export default function SubmitButton({ isValid, isSubmitting }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      className={`
        relative group 
        px-6 py-3 rounded-2xl font-semibold 
        transition-all duration-300 ease-out 
        ${isValid ? "bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 shadow-lg hover:shadow-xl" : "bg-gray-300 cursor-not-allowed"}
        text-white
      `}
      disabled={!isValid || isSubmitting}
    >
      {isSubmitting ? "...Sending" : "Submit"}
    </button>
  );
}
