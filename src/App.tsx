import "./App.css";
import { Badge } from "./components/Badge";
import { Card } from './components/Card'

function App() {
  return (
    <div>
      <Badge text="Оплачено" variant="success" />
      <Badge text="Ожидает" variant="warning" />
      <Badge text="Черновик" />

      <Card title='Статус заказа'>
        <p>Заказ №4092 передан курьеру</p>
        <Badge text='Оплачено' variant='success' />
      </Card>
    </div>
  );
}

export default App;
