import { renderToString } from "react-dom/server";
import MainSite from "./components/MainSite";

export function render() {
  return renderToString(<MainSite />);
}
