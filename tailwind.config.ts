import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				'mono': ['JetBrains Mono', 'monospace'],
				'orbitron': ['Orbitron', 'sans-serif'],
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				surface: 'hsl(var(--surface))',
				'surface-dark': 'hsl(var(--surface-dark))',
				
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					glow: 'hsl(var(--primary-glow))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
					glow: 'hsl(var(--secondary-glow))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
					glow: 'hsl(var(--accent-glow))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				cyber: {
					cyan: 'hsl(var(--cyber-cyan))',
					'cyan-glow': 'hsl(var(--cyber-cyan-glow))',
					magenta: 'hsl(var(--cyber-magenta))',
					'magenta-glow': 'hsl(var(--cyber-magenta-glow))',
					green: 'hsl(var(--cyber-green))',
					yellow: 'hsl(var(--cyber-yellow))'
				}
			},
			backgroundImage: {
				'gradient-cyber': 'var(--gradient-cyber)',
				'gradient-surface': 'var(--gradient-surface)',
				'gradient-glow': 'var(--gradient-glow)'
			},
			boxShadow: {
				'cyber': 'var(--shadow-cyber)',
				'magenta': 'var(--shadow-magenta)',
				'green': 'var(--shadow-green)',
				'glow-pulse': 'var(--glow-pulse)'
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-20px)' }
				},
				'glow-pulse': {
					'0%, 100%': { boxShadow: '0 0 20px hsl(var(--cyber-cyan) / 0.5)' },
					'50%': { boxShadow: '0 0 40px hsl(var(--cyber-cyan) / 0.8)' }
				},
				'text-glow': {
					'0%, 100%': { textShadow: '0 0 10px hsl(var(--cyber-cyan) / 0.5)' },
					'50%': { textShadow: '0 0 20px hsl(var(--cyber-cyan) / 1)' }
				},
				'particle-float': {
					'0%': { transform: 'translateY(100vh) translateX(-50px)' },
					'100%': { transform: 'translateY(-100px) translateX(50px)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'float': 'float 6s ease-in-out infinite',
				'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
				'text-glow': 'text-glow 2s ease-in-out infinite',
				'particle-float': 'particle-float 10s linear infinite'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
