import { useState } from 'react';
import { Layout, Menu, Button, Typography, theme } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined, HomeOutlined } from '@ant-design/icons';
import Home from '../pages/Home';

const { Sider, Content } = Layout;

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { token } = theme.useToken();

  return (
    <Layout style={{ height: '100vh', overflow: 'hidden', background: `${token.colorBgLayout} repeating-linear-gradient(45deg, transparent, transparent 5px, ${token.colorPrimaryBg} 5px, ${token.colorPrimaryBg} 7px)` }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{
          margin: '24px 0 24px 16px',
          borderRadius: token.borderRadiusLG,
          border: `1px solid ${token.colorPrimaryBorder}`,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          background: token.colorPrimary,
        }}
      >
        <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between' }}>
          {!collapsed && (
            <Typography.Text strong ellipsis style={{ color: token.colorTextLightSolid, fontSize: 14 }}>
              Untitled Project
            </Typography.Text>
          )}
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ color: token.colorTextLightSolid, fontSize: 16, flexShrink: 0 }}
          />
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['home']}
          style={{ background: 'transparent' }}
          items={[{ key: 'home', icon: <HomeOutlined />, label: 'Home' }]}
        />
      </Sider>
      <Layout style={{ overflow: 'auto', background: 'transparent' }}>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            background: token.colorBgContainer,
            borderRadius: token.borderRadiusLG,
            border: `1px solid ${token.colorPrimaryBorder}`,
          }}
        >
          <Home />
        </Content>
      </Layout>
    </Layout>
  );
}
