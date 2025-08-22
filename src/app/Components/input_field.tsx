'use client'
import React, { useState } from 'react';
import { Eye, EyeOff, X, Loader2 } from 'lucide-react';

interface InputFieldProps {  
  value?: string;  
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;  
  defaultValue?: string;
  label?: string;  
  placeholder?: string;  
  helperText?: string;  
  errorMessage?: string;  
  disabled?: boolean;  
  invalid?: boolean;  
  loading?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';  
  size?: 'sm' | 'md' | 'lg';
  showClearButton?: boolean;
  type?: 'text' | 'password' | 'email' | 'number';
  onClear?: () => void;
}

const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  defaultValue,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = 'outlined',
  size = 'md',
  showClearButton = false,
  type = 'text',
  onClear
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;
  
  // Use value if provided (controlled), otherwise use defaultValue (uncontrolled)
  const inputValue = value !== undefined ? value : undefined;

  // Size classes
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-base',
    lg: 'px-5 py-4 text-lg'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  // Variant classes
  const getVariantClasses = () => {
    const baseClasses = `w-full rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 ${sizeClasses[size]}`;
    
    if (disabled) {
      return `${baseClasses} bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed`;
    }

    if (invalid || errorMessage) {
      switch (variant) {
        case 'filled':
          return `${baseClasses} bg-red-50 border-red-300 text-red-900 focus:border-red-500 focus:ring-red-200`;
        case 'ghost':
          return `${baseClasses} bg-transparent border-transparent border-b-2 border-b-red-300 rounded-none focus:border-b-red-500 focus:ring-0`;
        default: // outlined
          return `${baseClasses} bg-white border-red-300 text-gray-900 focus:border-red-500 focus:ring-red-200`;
      }
    }

    switch (variant) {
      case 'filled':
        return `${baseClasses} bg-gray-100 border-gray-200 text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-blue-200`;
      case 'ghost':
        return `${baseClasses} bg-transparent border-transparent border-b-2 border-b-gray-300 rounded-none focus:border-b-blue-500 focus:ring-0`;
      default: // outlined
        return `${baseClasses} bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-200`;
    }
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <div className="w-full">
      {label && (
        <label className={`block text-sm font-medium mb-2 ${
          disabled ? 'text-gray-400' : invalid || errorMessage ? 'text-red-700' : 'text-gray-700'
        }`}>
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          type={inputType}
          value={inputValue}
          defaultValue={defaultValue}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          className={`${getVariantClasses()} ${
            (showClearButton && (inputValue || defaultValue)) || isPassword || loading ? 'pr-12' : ''
          } ${
            (showClearButton && (inputValue || defaultValue)) && (isPassword || loading) ? 'pr-20' : ''
          }`}
        />
        
        {/* Icons container */}
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
          {loading && (
            <Loader2 className={`${iconSizes[size]} text-gray-400 animate-spin`} />
          )}
          
          {showClearButton && (inputValue || defaultValue) && !disabled && !loading && (
            <button
              type="button"
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className={iconSizes[size]} />
            </button>
          )}
          
          {isPassword && !loading && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={disabled}
              className={`transition-colors ${
                disabled ? 'text-gray-300' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {showPassword ? (
                <EyeOff className={iconSizes[size]} />
              ) : (
                <Eye className={iconSizes[size]} />
              )}
            </button>
          )}
        </div>
      </div>
      
      {(helperText || errorMessage) && (
        <p className={`mt-2 text-sm ${
          errorMessage ? 'text-red-600' : 'text-gray-600'
        }`}>
          {errorMessage || helperText}
        </p>
      )}
    </div>
  );
};

const InputFields = () => {
  const [values, setValues] = useState({
    basic: '',
    email: '',
    password: '',
    disabled: 'Disabled input',
    error: 'Invalid value',
    loading: '',
    clearable: 'Clear me'
  });

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleClear = (field: string) => () => {
    setValues(prev => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Input Field Components</h1>
      
      {/* Basic Examples */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">Basic Variants</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputField
            label="Outlined (Default)"
            placeholder="Enter text..."
            defaultValue=""
            helperText="This is helper text"
            variant="outlined"
          />
          <InputField
            label="Filled Variant"
            placeholder="Enter text..."
            defaultValue=""
            helperText="This is helper text"
            variant="filled"
          />
          <InputField
            label="Ghost Variant"
            placeholder="Enter text..."
            defaultValue=""
            helperText="This is helper text"
            variant="ghost"
          />
        </div>
      </section>

      {/* Sizes */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">Sizes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputField
            label="Small"
            placeholder="Small input..."
            size="sm"
            defaultValue=""
          />
          <InputField
            label="Medium (Default)"
            placeholder="Medium input..."
            size="md"
            defaultValue=""
          />
          <InputField
            label="Large"
            placeholder="Large input..."
            size="lg"
            defaultValue=""
          />
        </div>
      </section>

      {/* States */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">States</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Disabled State"
            value={values.disabled}
            onChange={handleChange('disabled')}
            disabled
            helperText="This field is disabled"
          />
          <InputField
            label="Invalid State"
            value={values.error}
            onChange={handleChange('error')}
            invalid
            errorMessage="This field has an error"
          />
          <InputField
            label="Loading State"
            placeholder="Loading..."
            value={values.loading}
            onChange={handleChange('loading')}
            loading
            helperText="This field is loading"
          />
          <InputField
            label="With Clear Button"
            placeholder="Type to see clear button"
            value={values.clearable}
            onChange={handleChange('clearable')}
            showClearButton
            onClear={handleClear('clearable')}
            helperText="Clear button appears when there's text"
          />
        </div>
      </section>

      {/* Special Types */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">Special Types</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Email Input"
            type="email"
            placeholder="user@example.com"
            value={values.email}
            onChange={handleChange('email')}
            showClearButton
            onClear={handleClear('email')}
            helperText="Enter a valid email address"
          />
          <InputField
            label="Password Input"
            type="password"
            placeholder="Enter password"
            value={values.password}
            onChange={handleChange('password')}
            showClearButton
            onClear={handleClear('password')}
            helperText="Password toggle and clear available"
          />
        </div>
      </section>

      {/* Complex Examples */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">Complex Examples</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Large Filled with Error"
            variant="filled"
            size="lg"
            placeholder="Large filled input"
            defaultValue="Invalid large value"
            invalid
            errorMessage="This large field has validation errors"
            showClearButton
          />
          <InputField
            label="Small Ghost Password"
            variant="ghost"
            size="sm"
            type="password"
            placeholder="Small ghost password"
            value={values.password}
            onChange={handleChange('password')}
            helperText="Small ghost variant with password toggle"
          />
        </div>
      </section>
    </div>
  );
};

export default InputFields;