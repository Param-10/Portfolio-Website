import { renderToString } from "react-dom/server";
import App from "./App";
import ResumePage from "./components/ResumePage";
import ConnectPage from "./components/ConnectPage";

export function render() {
  return renderToString(<App />);
}

export function renderResume() {
  return renderToString(<ResumePage />);
}

export function renderConnect() {
  return renderToString(<ConnectPage />);
}
