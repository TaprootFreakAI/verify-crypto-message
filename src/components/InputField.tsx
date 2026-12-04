import { FieldError, FieldErrors, FieldValues, Path, UseFormRegister, get } from "react-hook-form";

interface InputFieldProps<T extends FieldValues> {
  id: Path<T>;
  label: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  type?: string;
  isTextArea?: boolean;
}

export function InputField<T extends FieldValues>({
  id,
  label,
  register,
  errors,
  type = "text",
  isTextArea = false,
}: InputFieldProps<T>): JSX.Element {
  const error: FieldError | undefined = get(errors, id);
  return (
    <div className="relative">
      {isTextArea ? (
        <textarea
          id="message"
          {...register(id, { required: `${label} is required` })}
          className={`block h-24 px-2.5 pb-2.5 pt-4 w-full text-sm dark:bg-[#242424] text-gray-900 rounded-lg border-[1.8px] ${
            error ? "border-red-500" : "border-gray-300 dark:border-gray-600 focus:border-blue-600"
          } appearance-none dark:text-white focus:outline-none focus:ring-0 peer`}
          placeholder=" "
          autoComplete="off"
        />
      ) : (
        <input
          type={type}
          id={id}
          {...register(id, { required: `${label} is required` })}
          className={`block px-2.5 pb-2.5 pt-4 w-full text-sm dark:bg-[#242424] text-gray-900 rounded-lg border-[1.8px] ${
            error ? "border-red-500" : "border-gray-300 dark:border-gray-600 focus:border-blue-600"
          } appearance-none dark:text-white focus:outline-none focus:ring-0 peer`}
          placeholder=" "
          autoComplete="off"
        />
      )}
      <div className={`absolute text-sm text-gray-500 dark:text-gray-400 ${error ? "peer-focus:text-red-500" : "peer-focus:text-blue-600"} duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-6 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1`}>
        <label htmlFor={id}>{label}</label>
        <div className="absolute h-[12px] -z-10 w-11/12 top-[3px] left-1 bg-white dark:bg-[#242424] rounded-xs"/>
      </div>
      {error && (
        <p className="text-left pl-2.5 pt-1 text-red-500 text-sm">
          {error.message}
        </p>
      )}
    </div>
  );
}
