"use client";
import React from "react";
import { generateUI } from "./actions/actions";
import Loading from "./loading";
import ErrorPage from "./components/Error";

interface Web {
  title: string | null | undefined;
  description: string | null | undefined;
  content: string | null;  
  javascript: string | null;
}

const Page = () => {
  const prompt = "Welcome to the ui generator, to get started, add prompt in url bar";
  const [uiContent, setUiContent] = React.useState<Web | null>({
    title: "",
    description: "",
    content: "",
    javascript: ""
  });
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const getUI = async () => {
      setLoading(true);
      const ui = await generateUI(prompt);
      console.log(ui);
      if (ui?.results) {
        setUiContent({
          title: ui.results.title ?? "",
          description: ui.results.description ?? "",
          content: ui.results.content ?? "",
          javascript: ui.results.javascript ?? ""
        });
      } else {
        setUiContent(null);
      }
      setLoading(false);
    };
    getUI();
  }, [prompt]);

  React.useEffect(() => {
    if (uiContent?.javascript) {
      try {
        new Function(uiContent.javascript)();
      } catch (error) {
        console.log("JS execution failed", error);
      }
    }
  }, [uiContent?.javascript]);
    

  if (loading) return <Loading/>;
  if (!uiContent) return <ErrorPage/>;

  return (
    <div
      className="prose"
      dangerouslySetInnerHTML={{ __html: uiContent.content || "" }}
    />
  );
};

export default Page;
