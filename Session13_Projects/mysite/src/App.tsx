import SetCookies from "./components/SetCookies";
import GetCookies from "./components/GetCookies";
import RemoveCookies from "./components/RemoveCookies";
function App() {
  return (
    <div>
      <SetCookies/>
      <hr />
      <GetCookies />
      <hr />
      <RemoveCookies />
    </div>
  );
}

export default App;
