import styled from "styled-components";

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ $invalidLable }) => ($invalidLable ? "#f87171" : "#6b7280")};
`;
const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  line-height: 1.5;
  background-color: ${({ $invalid }) => ($invalid ? "#f73f3f" : "#d1d5db")};
  color: ${({ $invalid }) => ($invalid ? "#ef4444" : "#374151")};
  border: 1px solid ${({ $invalid }) => ($invalid ? "#fed2d2" : "transparent")};
  border-radius: 0.25rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
`;

export default function CustomInput({ invalid, label, ...prop }) {
  let labelClass =
    "block my-2 text-xs font-bold tracking-widest text-stone-300 uppercase";
  let inputClass =
    "w-full px-3 py-2 leading-tight bg-stone-300 text-gray-700 border rounded shadow ";

  if (invalid) {
    labelClass =
      "block my-2 text-xs font-bold tracking-widest text-red-400 uppercase";
    inputClass =
      "w-full px-3 py-2 leading-tight bg-red-600 text-red-500 bg-red-100 border-red-300 border rounded shadow ";
  } else {
    labelClass =
      "block my-2 text-xs font-bold tracking-widest text-stone-300 uppercase";
    inputClass =
      "w-full px-3 py-2 leading-tight bg-stone-300 text-gray-700 border rounded shadow ";
  }

  return (
    <p>
      <label className={labelClass}>{label}</label>
      <input className={inputClass} {...prop} />
    </p>
  );
}
