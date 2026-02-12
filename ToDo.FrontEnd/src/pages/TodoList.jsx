import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Card, List, Tag, Button, Space, Statistic, Row, Col, Checkbox, Modal, message, Segmented, Empty, Spin } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined, CalendarOutlined, ClockCircleOutlined } from '@ant-design/icons';
import todoService from '../services/todoService';

function TodoList() {
    const location = useLocation();
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState(location.state?.filter || 'All');

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            setLoading(true);
            const data = await todoService.getAllTodos();
            setTodos(data);
        } catch (err) {
            message.error('Failed to load todos. Please make sure the backend is running.');
            console.error('Error fetching todos:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (todo) => {
        Modal.confirm({
            title: 'Delete Todo',
            content: `Are you sure you want to delete "${todo.title}"?`,
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: async () => {
                try {
                    await todoService.deleteTodo(todo.id);
                    setTodos(todos.filter(t => t.id !== todo.id));
                    message.success('Todo deleted successfully');
                } catch (err) {
                    message.error('Failed to delete todo');
                    console.error('Error deleting todo:', err);
                }
            }
        });
    };

    const handleToggleComplete = async (todo) => {
        try {
            const updatedTodo = {
                ...todo,
                isCompleted: !todo.isCompleted
            };
            await todoService.updateTodo(todo.id, updatedTodo);
            setTodos(todos.map(t => t.id === todo.id ? updatedTodo : t));
            message.success(updatedTodo.isCompleted ? 'Todo marked as completed' : 'Todo marked as active');
        } catch (err) {
            message.error('Failed to update todo');
            console.error('Error updating todo:', err);
        }
    };

    const filteredTodos = todos.filter(todo => {
        if (filter === 'Completed') return todo.isCompleted;
        if (filter === 'Active') return !todo.isCompleted;
        return true;
    });

    const getPriorityColor = (priority) => {
        const priorityLower = priority?.toLowerCase();
        if (priorityLower === 'high') return 'red';
        if (priorityLower === 'medium') return 'orange';
        if (priorityLower === 'low') return 'green';
        return 'default';
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '100px 0' }}>
                <Spin size="large" tip="Loading todos..." />
            </div>
        );
    }

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>
                    My Todo List
                </h1>
                <p style={{ color: '#666', fontSize: '16px' }}>Manage your tasks efficiently</p>
            </div>

            <Row gutter={16} style={{ marginBottom: '24px' }}>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="Total Tasks"
                            value={todos.length}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="Completed"
                            value={todos.filter(t => t.isCompleted).length}
                            valueStyle={{ color: '#52c41a' }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="Active"
                            value={todos.filter(t => !t.isCompleted).length}
                            valueStyle={{ color: '#faad14' }}
                        />
                    </Card>
                </Col>
            </Row>

            <div style={{ marginBottom: '24px' }}>
                <Segmented
                    options={[
                        { label: `All (${todos.length})`, value: 'All' },
                        { label: `Active (${todos.filter(t => !t.isCompleted).length})`, value: 'Active' },
                        { label: `Completed (${todos.filter(t => t.isCompleted).length})`, value: 'Completed' }
                    ]}
                    value={filter}
                    onChange={setFilter}
                    size="large"
                />
            </div>

            {filteredTodos.length === 0 ? (
                <Card>
                    <Empty
                        description={
                            <span>
                                No todos found
                                <br />
                                <Link to="/add">
                                    <Button type="primary" style={{ marginTop: '16px' }}>
                                        Create Your First Todo
                                    </Button>
                                </Link>
                            </span>
                        }
                    />
                </Card>
            ) : (
                <List
                    grid={{ gutter: 16, column: 1 }}
                    dataSource={filteredTodos}
                    renderItem={(todo) => (
                        <List.Item>
                            <Card
                                hoverable
                                style={{
                                    opacity: todo.isCompleted ? 0.7 : 1
                                }}
                            >
                                <div style={{ display: 'flex', gap: '16px' }}>
                                    <div>
                                        <Checkbox
                                            checked={todo.isCompleted}
                                            onChange={() => handleToggleComplete(todo)}
                                        />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{
                                            fontSize: '18px',
                                            fontWeight: 'bold',
                                            marginBottom: '8px',
                                            textDecoration: todo.isCompleted ? 'line-through' : 'none',
                                            color: todo.isCompleted ? '#999' : '#000'
                                        }}>
                                            {todo.title}
                                        </h3>
                                        {todo.description && (
                                            <p style={{
                                                marginBottom: '12px',
                                                color: todo.isCompleted ? '#999' : '#666'
                                            }}>
                                                {todo.description}
                                            </p>
                                        )}
                                        <Space wrap>
                                            {todo.priority && (
                                                <Tag color={getPriorityColor(todo.priority)}>
                                                    {todo.priority} Priority
                                                </Tag>
                                            )}
                                            {todo.dueDate && (
                                                <Tag icon={<CalendarOutlined />}>
                                                    {new Date(todo.dueDate).toLocaleDateString()}
                                                </Tag>
                                            )}
                                            {todo.createdAt && (
                                                <Tag icon={<ClockCircleOutlined />} color="default">
                                                    Created: {new Date(todo.createdAt).toLocaleDateString()}
                                                </Tag>
                                            )}
                                        </Space>
                                    </div>
                                    <div>
                                        <Space>
                                            <Link to={`/view/${todo.id}`}>
                                                <Button type="primary" icon={<EyeOutlined />}>
                                                    View
                                                </Button>
                                            </Link>
                                            <Link to={`/edit/${todo.id}`}>
                                                <Button icon={<EditOutlined />}>
                                                    Edit
                                                </Button>
                                            </Link>
                                            <Button
                                                danger
                                                icon={<DeleteOutlined />}
                                                onClick={() => handleDelete(todo)}
                                            >
                                                Delete
                                            </Button>
                                        </Space>
                                    </div>
                                </div>
                            </Card>
                        </List.Item>
                    )}
                />
            )}
        </div>
    );
}

export default TodoList;
