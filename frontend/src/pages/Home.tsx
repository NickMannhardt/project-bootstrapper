import { Badge, Card, Typography } from 'antd';
import { useEffect, useState } from 'react';

const { Title, Paragraph } = Typography;

type HealthStatus = 'loading' | 'active' | 'inactive';

export default function Home() {
  const [health, setHealth] = useState<HealthStatus>('loading');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? setHealth('active') : setHealth('inactive')))
      .catch(() => setHealth('inactive'));
  }, []);

  const statusMap: Record<HealthStatus, { status: 'processing' | 'success' | 'error'; text: string }> = {
    loading: { status: 'processing', text: 'Checking backend…' },
    active: { status: 'success', text: 'Backend active' },
    inactive: { status: 'error', text: 'Backend inactive' },
  };

  const { status, text } = statusMap[health];

  return (
    <>
      <Title>Welcome</Title>
      <Paragraph>Your project is ready. Start building.</Paragraph>
      <Card title="System Status" style={{ maxWidth: 320, marginTop: 8 }}>
        <Badge status={status} text={text} />
      </Card>
    </>
  );
}
