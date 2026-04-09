import { ConfigProvider } from 'antd';
import AppLayout from './components/AppLayout';
import theme from './theme';

function App() {
  return (
    <ConfigProvider theme={theme}>
      <AppLayout />
    </ConfigProvider>
  );
}

export default App;
