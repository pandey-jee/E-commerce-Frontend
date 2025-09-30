import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  ChevronRightIcon,
  CubeIcon,
  ShoppingBagIcon,
  UserIcon,
  HeartIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';
import clsx from 'clsx';

const Breadcrumb = ({ 
  items: customItems, 
  showHome = true, 
  separator = 'chevron', 
  size = 'md',
  variant = 'default',
  className 
}) => {
  const location = useLocation();
  
  // Generate breadcrumb items from current path if no custom items provided
  const generateBreadcrumbItems = () => {
    const pathnames = location.pathname.split('/').filter(x => x);
    const items = [];
    
    if (showHome) {
      items.push({
        label: 'Home',
        href: '/',
        icon: HomeIcon,
        isHome: true
      });
    }
    
    // Route mappings for better labels
    const routeLabels = {
      'shop': { label: 'Shop', icon: CubeIcon },
      'products': { label: 'Products', icon: CubeIcon },
      'product': { label: 'Product Details', icon: CubeIcon },
      'cart': { label: 'Shopping Cart', icon: ShoppingBagIcon },
      'checkout': { label: 'Checkout', icon: ShoppingBagIcon },
      'profile': { label: 'Profile', icon: UserIcon },
      'orders': { label: 'Orders', icon: ShoppingBagIcon },
      'order': { label: 'Order Details', icon: ShoppingBagIcon },
      'wishlist': { label: 'Wishlist', icon: HeartIcon },
      'admin': { label: 'Admin', icon: Cog6ToothIcon },
      'categories': { label: 'Categories', icon: CubeIcon },
      'coupons': { label: 'Coupons', icon: CubeIcon },
      'analytics': { label: 'Analytics', icon: CubeIcon },
      'settings': { label: 'Settings', icon: Cog6ToothIcon },
      'users': { label: 'Users', icon: UserIcon },
      'about': { label: 'About Us' },
      'contact': { label: 'Contact Us' },
      'privacy': { label: 'Privacy Policy' },
      'terms': { label: 'Terms of Service' },
      'returns': { label: 'Returns & Refunds' },
      'shipping': { label: 'Shipping Information' },
      'login': { label: 'Sign In' },
      'register': { label: 'Sign Up' },
      'forgot-password': { label: 'Forgot Password' },
      'reset-password': { label: 'Reset Password' },
      'loading-demo': { label: 'Loading Demo' },
      'toast-demo': { label: 'Toast Demo' }
    };
    
    // Build breadcrumb path
    let currentPath = '';
    pathnames.forEach((pathname, index) => {
      currentPath += `/${pathname}`;
      const routeInfo = routeLabels[pathname];
      
      // Skip IDs in paths (numeric segments)
      if (!isNaN(pathname)) {
        return;
      }
      
      items.push({
        label: routeInfo?.label || pathname.charAt(0).toUpperCase() + pathname.slice(1).replace('-', ' '),
        href: currentPath,
        icon: routeInfo?.icon,
        isLast: index === pathnames.length - 1
      });
    });
    
    return items;
  };
  
  const breadcrumbItems = customItems || generateBreadcrumbItems();
  
  if (breadcrumbItems.length <= 1 && !showHome) {
    return null;
  }
  
  // Size variants
  const sizeClasses = {
    sm: {
      container: 'text-xs',
      item: 'px-2 py-1',
      icon: 'h-3 w-3',
      separator: 'h-3 w-3'
    },
    md: {
      container: 'text-sm',
      item: 'px-3 py-2',
      icon: 'h-4 w-4',
      separator: 'h-4 w-4'
    },
    lg: {
      container: 'text-base',
      item: 'px-4 py-2',
      icon: 'h-5 w-5',
      separator: 'h-5 w-5'
    }
  };
  
  // Variant styles
  const variantClasses = {
    default: {
      container: 'bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700',
      item: 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white',
      current: 'text-gray-900 dark:text-white font-medium',
      separator: 'text-gray-400 dark:text-gray-500'
    },
    minimal: {
      container: 'bg-transparent border-0',
      item: 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200',
      current: 'text-gray-900 dark:text-white font-medium',
      separator: 'text-gray-300 dark:text-gray-600'
    },
    outlined: {
      container: 'bg-white dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-600',
      item: 'text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400',
      current: 'text-teal-600 dark:text-teal-400 font-semibold',
      separator: 'text-gray-400 dark:text-gray-500'
    },
    solid: {
      container: 'bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800',
      item: 'text-teal-700 dark:text-teal-300 hover:text-teal-900 dark:hover:text-teal-100',
      current: 'text-teal-900 dark:text-teal-100 font-semibold',
      separator: 'text-teal-500 dark:text-teal-400'
    }
  };
  
  const currentSize = sizeClasses[size];
  const currentVariant = variantClasses[variant];
  
  // Separator components
  const separators = {
    chevron: ChevronRightIcon,
    slash: () => <span>/</span>,
    arrow: () => <span>→</span>,
    dot: () => <span>•</span>
  };
  
  const SeparatorComponent = separators[separator] || separators.chevron;
  
  return (
    <nav 
      aria-label="Breadcrumb" 
      className={clsx(
        'rounded-lg px-4 py-2',
        currentSize.container,
        currentVariant.container,
        className
      )}
    >
      <ol className="flex items-center space-x-1">
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;
          const ItemIcon = item.icon;
          
          return (
            <li key={index} className="flex items-center">
              {/* Breadcrumb Item */}
              {item.href && !isLast ? (
                <Link
                  to={item.href}
                  className={clsx(
                    'inline-flex items-center rounded-md transition-colors duration-200',
                    currentSize.item,
                    currentVariant.item,
                    'hover:bg-white/50 dark:hover:bg-gray-700/50'
                  )}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {ItemIcon && (
                    <ItemIcon 
                      className={clsx(
                        'mr-1.5 flex-shrink-0',
                        currentSize.icon
                      )} 
                    />
                  )}
                  <span className="truncate max-w-[150px] sm:max-w-none">
                    {item.label}
                  </span>
                </Link>
              ) : (
                <span
                  className={clsx(
                    'inline-flex items-center rounded-md',
                    currentSize.item,
                    isLast ? currentVariant.current : currentVariant.item
                  )}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {ItemIcon && (
                    <ItemIcon 
                      className={clsx(
                        'mr-1.5 flex-shrink-0',
                        currentSize.icon
                      )} 
                    />
                  )}
                  <span className="truncate max-w-[150px] sm:max-w-none">
                    {item.label}
                  </span>
                </span>
              )}
              
              {/* Separator */}
              {!isLast && (
                <div className={clsx('mx-2', currentVariant.separator)}>
                  {typeof SeparatorComponent === 'function' && separator !== 'chevron' ? (
                    <SeparatorComponent />
                  ) : (
                    <SeparatorComponent className={currentSize.separator} />
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

// Preset breadcrumb components for common scenarios
export const ShopBreadcrumb = ({ productName, categoryName, ...props }) => {
  const items = [
    { label: 'Home', href: '/', icon: HomeIcon },
    { label: 'Shop', href: '/shop', icon: CubeIcon }
  ];
  
  if (categoryName) {
    items.push({ label: categoryName, href: `/shop?category=${encodeURIComponent(categoryName)}` });
  }
  
  if (productName) {
    items.push({ label: productName });
  }
  
  return <Breadcrumb items={items} {...props} />;
};

export const AdminBreadcrumb = ({ section, subsection, item, ...props }) => {
  const items = [
    { label: 'Admin', href: '/admin', icon: Cog6ToothIcon }
  ];
  
  if (section) {
    items.push({ 
      label: section, 
      href: `/admin/${section.toLowerCase()}`,
      icon: section === 'Products' ? CubeIcon : 
            section === 'Orders' ? ShoppingBagIcon :
            section === 'Users' ? UserIcon : undefined
    });
  }
  
  if (subsection) {
    items.push({ label: subsection });
  }
  
  if (item) {
    items.push({ label: item });
  }
  
  return <Breadcrumb items={items} variant="outlined" {...props} />;
};

export const CheckoutBreadcrumb = ({ currentStep, ...props }) => {
  const steps = [
    { label: 'Cart', href: '/cart', completed: true },
    { label: 'Shipping', href: '/checkout', completed: currentStep > 1 },
    { label: 'Payment', completed: currentStep > 2 },
    { label: 'Confirmation', completed: currentStep > 3 }
  ];
  
  const items = steps.map((step, index) => ({
    label: step.label,
    href: step.completed && step.href ? step.href : undefined,
    isCompleted: step.completed,
    isCurrent: index + 1 === currentStep
  }));
  
  return (
    <nav aria-label="Checkout Steps" className="mb-8">
      <ol className="flex items-center justify-center space-x-4 sm:space-x-8">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            <div className="flex items-center">
              <div className={clsx(
                'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium',
                item.isCompleted 
                  ? 'bg-teal-600 text-white' 
                  : item.isCurrent
                    ? 'bg-teal-100 text-teal-600 border-2 border-teal-600'
                    : 'bg-gray-100 text-gray-400'
              )}>
                {item.isCompleted ? (
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <span className={clsx(
                'ml-2 font-medium',
                item.isCurrent ? 'text-teal-600' : 'text-gray-500'
              )}>
                {item.label}
              </span>
            </div>
            {index < items.length - 1 && (
              <ChevronRightIcon className="ml-4 h-5 w-5 text-gray-300" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;