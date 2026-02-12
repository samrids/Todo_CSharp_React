import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Card, Descriptions, Tag, Button, Spin, Modal, message, Space, Badge } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined, CheckCircleOutlined, ClockCircleOutlined, CalendarOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import todoService from '../services/todoService';

function ViewTodo() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [todo, setTodo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTodo();
    }, [id]);

    const fetchTodo = async () => {
        try {
            setLoading(true);
            const data = await todoService.getTodoById(id);
            setTodo(data);
        } catch (err) {
            message.error('Failed to load todo');
            console.error('Error fetching todo:', err);
            navigate('/');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = () => {
        Modal.confirm({
            title: 'Delete Todo',
            content: `Are you sure you want to delete "${todo.title}"?`,
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk: async () => {
                try {
                    await todoService.deleteTodo(id);
                    message.success('Todo deleted successfully');
                    navigate('/');
                } catch (err) {
                    message.error('Failed to delete todo');
                    console.error('Error deleting todo:', err);
                }
            }
        });
    };

    const handleToggleComplete = async () => {
        try {
            const updatedTodo = {
                ...todo,
                isCompleted: !todo.isCompleted
            };
            await todoService.updateTodo(id, updatedTodo);
            setTodo(updatedTodo);
            message.success(updatedTodo.isCompleted ? 'Todo marked as completed' : 'Todo marked as active');
        } catch (err) {
            message.error('Failed to update todo');
            console.error('Error updating todo:', err);
        }
    };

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
                <Spin size="large" tip="Loading todo..." />
            </div>
        );
    }

    if (!todo) {
        return (
            <div style={{ textAlign: 'center', padding: '100px 0' }}>
                <p>Todo not found</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <Button
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate('/')}
                style={{ marginBottom: '16px' }}
            >
                Back to List
            </Button>

            <Card
                title={
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '24px' }}>{todo.title}</span>
                        <div>
                            <Badge
                                status={todo.isCompleted ? 'success' : 'processing'}
                                text={todo.isCompleted ? 'Completed' : 'In Progress'}
                            />
                        </div>
                    </div>
                }
                extra={
                    <Space>
                        <Button
                            type={todo.isCompleted ? 'default' : 'primary'}
                            icon={todo.isCompleted ? <ClockCircleOutlined /> : <CheckCircleOutlined />}
                            onClick={handleToggleComplete}
                        >
                            {todo.isCompleted ? 'Mark Incomplete' : 'Mark Complete'}
                        </Button>
                    </Space>
                }
            >
                {todo.description && (
                    <div style={{ marginBottom: '24px', padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
                        <h4 style={{ marginBottom: '8px' }}>Description</h4>
                        <p style={{ margin: 0 }}>{todo.description}</p>
                    </div>
                )}

                <Descriptions bordered column={2}>
                    {todo.priority && (
                        <Descriptions.Item label="Priority">
                            <Tag color={getPriorityColor(todo.priority)} style={{ fontSize: '14px' }}>
                                {todo.priority}
                            </Tag>
                        </Descriptions.Item>
                    )}
                    
                    <Descriptions.Item label="Status">
                        <Tag color={todo.isCompleted ? 'success' : 'processing'}>
                            {todo.isCompleted ? 'Completed' : 'In Progress'}
                        </Tag>
                    </Descriptions.Item>

                    {todo.dueDate && (
                        <Descriptions.Item label="Due Date" span={2}>
                            <CalendarOutlined style={{ marginRight: '8px' }} />
                            {dayjs(todo.dueDate).format('MMMM D, YYYY')}
                        </Descriptions.Item>
                    )}

                    {todo.createdAt && (
                        <Descriptions.Item label="Created">
                            {dayjs(todo.createdAt).format('MMMM D, YYYY')}
                        </Descriptions.Item>
                    )}

                    {todo.updatedAt && (
                        <Descriptions.Item label="Last Updated">
                            {dayjs(todo.updatedAt).format('MMMM D, YYYY')}
                        </Descriptions.Item>
                    )}
                </Descriptions>

                <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                    <Link to={`/edit/${todo.id}`}>
                        <Button type="primary" icon={<EditOutlined />} size="large">
                            Edit Todo
                        </Button>
                    </Link>
                    <Button danger icon={<DeleteOutlined />} size="large" onClick={handleDelete}>
                        Delete Todo
                    </Button>
                </div>
            </Card>
        </div>
    );
}

export default ViewTodo;
