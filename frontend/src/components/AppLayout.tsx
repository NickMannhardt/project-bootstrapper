import { useState } from 'react';
import { Layout, Menu, Button, theme } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined, HomeOutlined } from '@ant-design/icons';
import Home from '../pages/Home';

const { Sider, Content } = Layout;

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { token } = theme.useToken();

  return (
    <Layout style={{ height: '100vh', overflow: 'hidden' }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{
          margin: '24px 0 24px 16px',
          borderRadius: token.borderRadiusLG,
          border: `1px solid ${token.colorBorderSecondary}`,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            height: 32,
            margin: 16,
            background: 'rgba(255,255,255,0.15)',
            borderRadius: 6,
          }}
        />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['home']}
          items={[{ key: 'home', icon: <HomeOutlined />, label: 'Home' }]}
        />
        <div style={{ marginTop: 'auto', padding: 16, display: 'flex', justifyContent: collapsed ? 'center' : 'flex-end' }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ color: token.colorTextLightSolid, fontSize: 16 }}
          />
        </div>
      </Sider>
      <Layout style={{ overflow: 'auto' }}>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            background: token.colorBgContainer,
            borderRadius: token.borderRadiusLG,
          }}
        >
          <Home />
        </Content>
      </Layout>
    </Layout>
  );
}
