import OnThisPage from "@/components/OnThisPage";

export default function ResourcesLayout({ children }) {
  return (
    <>
      {children}
      <OnThisPage />
    </>
  );
}
