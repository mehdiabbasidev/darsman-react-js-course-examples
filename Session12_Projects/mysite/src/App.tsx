import ErrorBoundary from "./components/ErrorBoundary";
import MyComponent from "./components/MyComponent";

function App() {
  return (
    <ErrorBoundary>
      <MyComponent/>
    </ErrorBoundary>
  );
}

export default App;
