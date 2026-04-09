import { useState } from 'react';
import { Layout, Menu, Button, ConfigProvider, theme } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined, HomeOutlined } from '@ant-design/icons';
import Home from '../pages/Home';
import { colors } from '../colors';

const { Sider, Content } = Layout;

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { token } = theme.useToken();

  return (
    <Layout style={{ height: '100vh', overflow: 'hidden', background: `${colors.pageBg} repeating-linear-gradient(45deg, transparent, transparent 5px, ${colors.stripeColor} 5px, ${colors.stripeColor} 7px)` }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{
          margin: '24px 0 24px 16px',
          borderRadius: token.borderRadiusLG,
          border: `1px solid ${colors.sidebarBorder}`,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          background: colors.sidebarBg,
        }}
      >
        <div style={{ padding: 16, display: 'flex', justifyContent: collapsed ? 'center' : 'flex-end' }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ color: token.colorTextLightSolid, fontSize: 16 }}
          />
        </div>
        <ConfigProvider theme={{ components: { Menu: { darkItemSelectedBg: colors.sidebarSelectedBg } } }}>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={['home']}
            style={{ background: 'transparent' }}
            items={[{ key: 'home', icon: <HomeOutlined />, label: 'Home' }]}
          />
        </ConfigProvider>
      </Sider>
      <Layout style={{ overflow: 'auto', background: 'transparent' }}>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            background: token.colorBgContainer,
            borderRadius: token.borderRadiusLG,
            border: `1px solid ${colors.sidebarBorder}`,
          }}
        >
          <Home />
        </Content>
      </Layout>
    </Layout>
  );
}
