import { Col, Row, Input, Button, Select, Tag } from 'antd';
import Todo from '../Todo';
import { addTodo } from '../redux/todo/todoSlice';
import { useDispatch } from 'react-redux'
import { nanoid } from 'nanoid';
import { use, useState } from 'react';
import { useSelector } from 'react-redux'
import { selectTodoList } from '../redux/todo/todoSelector';

export default function TodoList() {

  // Tên của todo nhập vào
  const [todoName, setTodoName] = useState('');
  const handleChangeInput = (e) => {
    setTodoName(e.target.value)
  }

  // Độ quan trọng của todo
  const [todoPriority, setTodoPriority] = useState('Medium')
  const handleChangeSelect = (value) => {
    setTodoPriority(value)
  }

  // Gọi dispatch để thêm vào todo
  const dispatch = useDispatch();
  const addAction = () => {
    dispatch(addTodo({
      id: nanoid(),
      name: todoName,
      complete: false,
      priority: todoPriority
    }))
  }

  const todoList = useSelector(selectTodoList)

  return (
    <Row style={{ height: 'calc(100% - 40px)' }}>
      <Col span={24} style={{ height: 'calc(100% - 40px)', overflowY: 'auto' }}>
        {
          todoList.map((item) => (<Todo name={item.name} prioriry={item.priority} />))
        }
      </Col>
      <Col span={24}>
        <Input.Group style={{ display: 'flex' }} compact>
          <Input value={todoName} onChange={handleChangeInput} />
          <Select defaultValue="Medium">
            <Select.Option value='High' onChange={handleChangeSelect} label='High'>
              <Tag color='red'>High</Tag>
            </Select.Option>
            <Select.Option value='Medium' label='Medium'>
              <Tag color='blue'>Medium</Tag>
            </Select.Option>
            <Select.Option value='Low' label='Low'>
              <Tag color='gray'>Low</Tag>
            </Select.Option>
          </Select>
          <Button type='primary' onClick={addAction}>
            Add
          </Button>
        </Input.Group>
      </Col>
    </Row>
  );
}
