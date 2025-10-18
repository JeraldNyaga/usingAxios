import "./App.css";
import { DadJoke } from "./components/getDadJoke";
import { FirstRequest } from "./components/getRequest";

import { UserForm } from "./components/userName";
function App() {
  return (
    <>
      <FirstRequest />
      <DadJoke />
      <p>Hello</p>
      <UserForm />
    </>
  );
}

export default App;
