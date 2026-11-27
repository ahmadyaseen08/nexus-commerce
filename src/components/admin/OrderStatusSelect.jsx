import { ORDER_STATUSES } from '../../constants';
import StatusSelect from './StatusSelect';

export default function OrderStatusSelect(props) {
  return <StatusSelect options={ORDER_STATUSES} {...props} />;
}
