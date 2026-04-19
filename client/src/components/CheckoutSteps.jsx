import { FiCheck } from 'react-icons/fi';

const steps = ['Cart', 'Shipping', 'Payment', 'Review & Place'];

export default function CheckoutSteps({ active }) {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, i) => {
        const done = i < active;
        const current = i === active;
        return (
          <div key={step} className="flex items-center">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold
              ${done ? 'bg-green-500 text-white' : current ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              {done ? <FiCheck size={16} /> : i + 1}
            </div>
            <span className={`ml-2 text-sm hidden sm:block ${current ? 'font-semibold text-blue-600' : done ? 'text-green-600' : 'text-gray-400'}`}>
              {step}
            </span>
            {i < steps.length - 1 && (
              <div className={`w-8 sm:w-16 h-0.5 mx-2 ${done ? 'bg-green-500' : 'bg-gray-200'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
