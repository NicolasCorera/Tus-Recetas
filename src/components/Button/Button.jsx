import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon.jsx';
import styles from './Button.module.css';

export default function Button({ to, variant = 'primary', size, icon, className: extraClassName, type = 'button', children, ...props }) {
  const className = [styles.button, styles[variant], size && styles[size], extraClassName].filter(Boolean).join(' ');
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {children}
    </>
  );

  if (to) {
    return <Link to={to} viewTransition className={className} {...props}>{content}</Link>;
  }

  return <button type={type} className={className} {...props}>{content}</button>;
}
