import { useNavigate } from 'react-router-dom';
import DealRoomSection from '../../components/sections/DealRoomSection';
import Layout from '../../components/Layout';

export default function Deals() {
  const navigate = useNavigate();
  return <Layout><DealRoomSection /></Layout>;
}

