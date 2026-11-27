import Badge from './Badge';
import { formatStatus } from '../../utils/formatters';

const TONES = {
  pending: 'warning',
  processing: 'info',
  shipped: 'info',
  delivered: 'success',
  cancelled: 'danger',
  new: 'info',
  active: 'success',
  vip: 'warning',
  'in-progress': 'warning',
  resolved: 'success',
};

export default function StatusBadge({ status }) {
  return <Badge tone={TONES[status]}>{formatStatus(status)}</Badge>;
}
