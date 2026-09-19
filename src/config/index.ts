const getEnv = (key: string, value: string | undefined): string => {
  if (!value) throw new Error(`Error: missing environment variable: ${key}`);
  return value;
};

const config = {
  job: {
    position: getEnv("VITE_JOB_POSITION", import.meta.env.VITE_JOB_POSITION),
    location: getEnv("VITE_JOB_LOCATION", import.meta.env.VITE_JOB_LOCATION)
  },
  meta: {
    phone: getEnv("VITE_PHONE_NUMBER", import.meta.env.VITE_PHONE_NUMBER),
    profession: getEnv("VITE_PROFESSION", import.meta.env.VITE_PROFESSION),
    email: getEnv("VITE_EMAIL_ADDRESS", import.meta.env.VITE_EMAIL_ADDRESS),
    bigBang: Number(getEnv("VITE_BIG_BANG", import.meta.env.VITE_BIG_BANG))
  },
  supabase: {
    url: getEnv("VITE_SUPABASE_URL", import.meta.env.VITE_SUPABASE_URL),
    key: getEnv("VITE_SUPABASE_PUBLISHABLE_KEY", import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)
  }
} as const;

export default config;
