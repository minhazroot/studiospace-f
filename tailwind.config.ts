import type { Config } from 'tailwindcss';
export default { darkMode: 'class', content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}', './context/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors: { ink:'#20231F', cream:'#F8F7F3', moss:'#5D6B46', lime:'#D6F47D' }, fontFamily: { sans:['Arial','Helvetica','sans-serif'] } } }, plugins: [] } satisfies Config;
