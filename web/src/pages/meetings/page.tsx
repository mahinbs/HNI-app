import { useNavigate } from 'react-router-dom';
import BoardMeetingsSection from '../../components/sections/BoardMeetingsSection';
import Layout from '../../components/Layout';

export default function Meetings() {
  const navigate = useNavigate();
  return <Layout><BoardMeetingsSection /></Layout>;
}

