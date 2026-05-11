import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Link } from 'react-router-dom';

const SignUp = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({ name: '', email: '', password: '' });

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', password: '' };

    if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
      isValid = false;
    }
    if (!formData.email.includes('@')) {
      newErrors.email = 'Enter a valid email';
      isValid = false;
    }
    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      toast.success('Account created successfully!');
      console.log('Final Data:', formData);
    } else {
      toast.error('Please fix the errors');
    }
  };

  return (
    <div className="py-16 flex flex-col lg:flex-row items-center gap-20">
      {/* Левая часть с картинкой (можно оставить пустой блок или вставить img) */}
      <div className="hidden lg:block w-3/5 bg-[#CBE4E8] rounded-r-md min-h-[600px]">
         <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000" alt="side" className="w-full h-full object-cover" />
      </div>

      <div className="w-full lg:w-1/3 px-4">
        <h2 className="text-4xl font-medium mb-3">Create an account</h2>
        <p className="mb-10">Enter your details below</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Поле Имени */}
          <div>
            <input 
              type="text" 
              placeholder="Name"
              className={`w-full border-b ${errors.name ? 'border-[#DB4444]' : 'border-gray-400'} py-2 outline-none transition`}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            {errors.name && <span className="text-[#DB4444] text-xs">{errors.name}</span>}
          </div>

          {/* Поле Email */}
          <div>
            <input 
              type="email" 
              placeholder="Email"
              className={`w-full border-b ${errors.email ? 'border-[#DB4444]' : 'border-gray-400'} py-2 outline-none transition`}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            {errors.email && <span className="text-[#DB4444] text-xs">{errors.email}</span>}
          </div>

          {/* Поле Пароля */}
          <div>
            <input 
              type="password" 
              placeholder="Password"
              className={`w-full border-b ${errors.password ? 'border-[#DB4444]' : 'border-gray-400'} py-2 outline-none transition`}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            {errors.password && <span className="text-[#DB4444] text-xs">{errors.password}</span>}
          </div>

          <button type="submit" className="bg-[#DB4444] text-white py-4 rounded font-medium hover:bg-[#c33a3a] transition mt-4">
            Create Account
          </button>
        </form>

        <div className="mt-8 text-center text-gray-500">
          Already have an account? <Link to="/login" className="text-black font-medium underline ml-2">Log in</Link>
        </div>
      </div>
    </div>
  );
};

// ВОТ ЭТА СТРОКА ОЧЕНЬ ВАЖНА!
export default SignUp;