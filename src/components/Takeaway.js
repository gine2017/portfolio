import { interBody, interBold } from "@/utils";

export default function Takeaway({
  items = [],
  heading = "What this changed",
  textColor = "text-purple",
  borderColor = "border-purple",
  bgColor = "bg-purple/10",
}) {
  const Item = ({ label, text }) => (
    <>
      {label && (
        <span className={`${interBold.className} ${textColor}`}>{label}</span>
      )}
      {label && text && !/^[,.;:]/.test(text) ? " " : ""}
      {text}
    </>
  );

  return (
    <div className={`border-l-4 ${borderColor} ${bgColor} p-6 rounded-r-lg`}>
      <p className={`${interBold.className} ${textColor} text-xl mb-2`}>
        {heading}
      </p>
      <div className={`text-2xl leading-relaxed ${interBody.className}`}>
        {items.length === 1 ? (
          <p>
            <Item {...items[0]} />
          </p>
        ) : (
          <ul className="list-disc ml-8 flex flex-col gap-y-2">
            {items.map((item, i) => (
              <li key={i}>
                <Item {...item} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
