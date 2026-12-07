export const FormsSourceCodeLink = ({ link }: { link: string }) => {
  return (
    <div style={{ padding: "1rem" }}>
      <a
        style={{ textDecoration: "underline", color: "#0d7e82" }}
        href={link}
        target="_blank"
        rel="noreferrer"
      >
        Se forms-koden
      </a>
    </div>
  );
};
