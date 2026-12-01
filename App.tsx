
import StackRoutes from "./src/routes/StackRoutes";
import { EstoqueProvider } from "./src/context/EstoqueContext";

export default function App() {
  return (
    <EstoqueProvider>
      <StackRoutes />
    </EstoqueProvider>
  );
}
