import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Form, Input, Radio, DatePicker, Checkbox, Button, Card, message, Alert, Spin } from 'antd';
import { ArrowLeftOutlined, SaveOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import todoService from '../services/todoService';

const { TextArea } = Input;

function EditTodo() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        const fetchTodo = async () => {
            try {
                setLoading(true);
                const data = await todoService.getTodoById(id);

                form.setFieldsValue({
                    title: data.title || '',
                    description: data.description || '',
                    priority: data.priority || 'Medium',
                    dueDate: data.dueDate ? dayjs(data.dueDate) : null,
                    isCompleted: data.isCompleted || false
                });
            } catch (err) {
                message.error('Failed to load todo');
                console.error('Error fetching todo:', err);
                navigate('/');
            } finally {
                setLoading(false);
            }
        };

        fetchTodo();
    }, [id, form, navigate]);

    const handleSubmit = async (values) => {
        try {
            setSaving(true);
            const todoData = {
                title: values.title,
                description: values.description || '',
                priority: values.priority,
                dueDate: values.dueDate ? values.dueDate.toISOString() : null,
                isCompleted: values.isCompleted || false
            };
            await todoService.updateTodo(id, todoData);
            message.success('Todo updated successfully!');
            navigate('/');
        } catch (err) {
            message.error('Failed to update todo');
            console.error('Error updating todo:', err);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '100px 0' }}>
                <Spin size="large" tip="Loading todo..." />
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <Button
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate('/')}
                style={{ marginBottom: '16px' }}
            >
                Back to List
            </Button>

            <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
                Edit Todo
            </h1>
            <p style={{ color: '#666', marginBottom: '24px' }}>Update your task details</p>

            <Card>
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                >
                    <Form.Item
                        label="Title"
                        name="title"
                        rules={[{ required: true, message: 'Please enter a title' }]}
                    >
                        <Input
                            placeholder="Enter todo title"
                            size="large"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Description"
                        name="description"
                    >
                        <TextArea
                            rows={4}
                            placeholder="Enter todo description (optional)"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Priority"
                        name="priority"
                    >
                        <Radio.Group size="large">
                            <Radio.Button value="Low">Low</Radio.Button>
                            <Radio.Button value="Medium">Medium</Radio.Button>
                            <Radio.Button value="High">High</Radio.Button>
                        </Radio.Group>
                    </Form.Item>

                    <Form.Item
                        label="Due Date"
                        name="dueDate"
                    >
                        <DatePicker
                            style={{ width: '100%' }}
                            size="large"
                            format="YYYY-MM-DD"
                        />
                    </Form.Item>

                    <Form.Item
                        name="isCompleted"
                        valuePropName="checked"
                    >
                        <Checkbox>Mark as completed</Checkbox>
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={saving}
                            icon={<SaveOutlined />}
                            size="large"
                            style={{ marginRight: '8px' }}
                        >
                            Save Changes
                        </Button>
                        <Button
                            onClick={() => navigate('/')}
                            size="large"
                        >
                            Cancel
                        </Button>
                    </Form.Item>
                </Form>
            </Card>

            <Alert
                message="Note:"
                description="Make sure to save your changes before leaving this page."
                type="warning"
                showIcon
                style={{ marginTop: '16px' }}
            />
        </div>
    );
}

export default EditTodo;
