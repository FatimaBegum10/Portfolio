import { motion } from 'framer-motion';

const Button = ({ variant = 'primary', children, as, ...props }) => {
  const variants = {
    primary: 'bg-accent text-slate-950 hover:bg-accent/90',
    secondary: 'bg-white/10 border border-white/10 text-white hover:bg-white/15',
    ghost: 'bg-transparent text-white/80 hover:text-white'
  };

  const Component = as || 'button';
  const MotionComponent = typeof Component === 'string' ? motion[Component] : motion(Component);

  return (
    <MotionComponent
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={`inline-flex items-center justify-center rounded-[24px] px-6 py-3 text-sm font-semibold transition ${variants[variant]}`}
      {...props}
    >
      {children}
    </MotionComponent>
  );
};

export default Button;
