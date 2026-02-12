import { Layout as AntLayout, Menu } from 'antd';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { CheckSquareOutlined, PlusOutlined, UnorderedListOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';

const { Header, Content, Footer } = AntLayout;

function Layout() {
    const location = useLocation();
    const currentPath = location.pathname;

    const menuItems = [
        {
            key: '/',
            icon: <UnorderedListOutlined />,
            label: <Link to="/">All Todos</Link>,
        },
        {
            key: '/incomplete',
            icon: <ClockCircleOutlined />,
            label: <Link to="/incomplete">Active</Link>,
        },
        {
            key: '/completed',
            icon: <CheckCircleOutlined />,
            label: <Link to="/completed">Completed</Link>,
        },
        {
            key: '/add',
            icon: <PlusOutlined />,
            label: <Link to="/add">Add Todo</Link>,
            style: { marginLeft: 'auto' }
        }
    ];

    return (
        <AntLayout style={{ minHeight: '100vh' }}>
            <Header style={{
                display: 'flex',
                alignItems: 'center',
                background: '#001529',
                padding: '0 50px'
            }}>
                <div style={{
                    color: 'white',
                    fontSize: '24px',
                    fontWeight: 'bold',
                    marginRight: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}>
                    <CheckSquareOutlined style={{ fontSize: '28px' }} />
                    Todo Master
                </div>
                <Menu
                    theme="dark"
                    mode="horizontal"
                    selectedKeys={[currentPath]}
                    items={menuItems}
                    style={{ flex: 1, minWidth: 0 }}
                />
            </Header>
            
            <Content style={{ padding: '24px 50px', background: '#f0f2f5' }}>
                <div style={{
                    background: '#fff',
                    padding: '24px',
                    borderRadius: '8px',
                    minHeight: 'calc(100vh - 200px)'
                }}>
                    <Outlet />
                </div>
            </Content>
            
            <Footer style={{ textAlign: 'center', background: '#001529', color: 'rgba(255,255,255,0.65)' }}>
                © 2026 Todo Master. Built with React + Ant Design
            </Footer>
        </AntLayout>
    );
}

export default Layout;
