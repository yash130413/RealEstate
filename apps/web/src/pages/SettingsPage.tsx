import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Info,
  Plus,
  Trash2,
} from 'lucide-react';
import { useAuthStore } from '../store';
import { getRoleTheme } from '../utils/roleTheme';

interface EnvironmentVariable {
  id: number;
  key: string;
  value: string;
}

interface SettingFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  copied: boolean;
  onCopy: () => void;
}

const SettingField = ({
  label,
  value,
  onChange,
  copied,
  onCopy,
}: SettingFieldProps) => (
  <div>
    <div className="mb-2 flex items-center gap-2">
      <label className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
        {label}
      </label>
      <Info
        aria-label={`${label} information`}
        className="h-3.5 w-3.5 text-gray-400"
      />
    </div>
    <div className="flex items-center gap-3 rounded-xl border border-[#d8cfbf] bg-[#f3ede3]/60 px-3.5 py-2.5 dark:border-gray-700 dark:bg-gray-800">
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-w-0 flex-1 bg-transparent text-sm text-gray-950 outline-none placeholder:text-gray-400 dark:text-gray-100"
        aria-label={label}
      />
      <button
        type="button"
        onClick={onCopy}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-950 text-white transition-colors hover:bg-[#b04f2f] dark:bg-white dark:text-gray-950"
        aria-label={`Copy ${label}`}
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  </div>
);

export const SettingsPage = () => {
  const { user } = useAuthStore();
  const roleTheme = getRoleTheme(user?.role);

  const [buildCommand, setBuildCommand] = useState('npm run build');
  const [outputDirectory, setOutputDirectory] = useState('dist');
  const [installCommand, setInstallCommand] = useState('npm install');
  const [environmentOpen, setEnvironmentOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [copyError, setCopyError] = useState('');
  const [environmentVariables, setEnvironmentVariables] = useState<
    EnvironmentVariable[]
  >([{ id: 1, key: '', value: '' }]);

  const copyValue = async (field: string, value: string) => {
    setCopyError('');

    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
    } catch {
      setCopyError(`Could not copy ${field.toLowerCase()}.`);
    }
  };

  const updateEnvironmentVariable = (
    id: number,
    property: 'key' | 'value',
    nextValue: string
  ) => {
    setEnvironmentVariables((variables) =>
      variables.map((variable) =>
        variable.id === id ? { ...variable, [property]: nextValue } : variable
      )
    );
  };

  const addEnvironmentVariable = () => {
    setEnvironmentVariables((variables) => [
      ...variables,
      { id: Date.now(), key: '', value: '' },
    ]);
  };

  const removeEnvironmentVariable = (id: number) => {
    setEnvironmentVariables((variables) =>
      variables.filter((variable) => variable.id !== id)
    );
  };

  return (
    <div className="min-h-full space-y-6 animate-fadeIn">
      {/* Editorial Settings Header */}
      <div className={`rounded-2xl border border-[#d8cfbf] ${roleTheme.surfaceBg} p-6 md:p-8 text-gray-950 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100`}>
        <span className={`inline-flex items-center gap-2 rounded-full ${roleTheme.accentBg} px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-950`}>
          {roleTheme.eyebrow}
        </span>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.04em]">
          Workspace{' '}
          <span className="italic font-normal" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
            settings.
          </span>
        </h1>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-400">
          Manage your build configuration, environment variables, and account preferences.
        </p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#d8cfbf] bg-[#fffdfa] shadow-[0_18px_40px_rgba(46,38,28,0.06)] dark:border-gray-800 dark:bg-gray-900">
        <div className="px-7 py-7 sm:px-8">
          <h2 className="mb-6 text-lg font-medium tracking-tight text-gray-950 dark:text-gray-100">
            Build and Output Settings
          </h2>

          <div className="space-y-6">
            <SettingField
              label="Build Command"
              value={buildCommand}
              onChange={setBuildCommand}
              copied={copiedField === 'Build Command'}
              onCopy={() => copyValue('Build Command', buildCommand)}
            />

            <SettingField
              label="Output Directory"
              value={outputDirectory}
              onChange={setOutputDirectory}
              copied={copiedField === 'Output Directory'}
              onCopy={() => copyValue('Output Directory', outputDirectory)}
            />

            <SettingField
              label="Install Command"
              value={installCommand}
              onChange={setInstallCommand}
              copied={copiedField === 'Install Command'}
              onCopy={() => copyValue('Install Command', installCommand)}
            />
          </div>

          {copyError && (
            <p role="alert" className="mt-4 text-sm text-[#b04f2f]">
              {copyError}
            </p>
          )}
        </div>

        <div className="border-t border-[#d8cfbf] dark:border-gray-800">
          <button
            type="button"
            onClick={() => setEnvironmentOpen((open) => !open)}
            className="flex w-full items-center gap-3 px-7 py-5 text-left text-base font-medium text-gray-950 transition-colors hover:bg-[#f3ede3]/60 dark:text-gray-100 dark:hover:bg-gray-800 sm:px-8"
            aria-expanded={environmentOpen}
          >
            {environmentOpen ? (
              <ChevronDown className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronRight className="h-4 w-4 text-gray-500" />
            )}
            Environment Variables
          </button>

          {environmentOpen && (
            <div className="border-t border-[#d8cfbf] px-7 py-6 dark:border-gray-800 sm:px-8">
              <div className="space-y-3">
                {environmentVariables.map((variable) => (
                  <div key={variable.id} className="flex gap-3">
                    <input
                      value={variable.key}
                      onChange={(event) =>
                        updateEnvironmentVariable(
                          variable.id,
                          'key',
                          event.target.value
                        )
                      }
                      placeholder="KEY"
                      aria-label="Environment variable key"
                      className="w-1/3 rounded-xl border border-[#d8cfbf] bg-[#f3ede3]/60 px-3 py-2.5 text-sm text-gray-950 outline-none placeholder:text-gray-400 focus:border-gray-950 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                    />
                    <input
                      value={variable.value}
                      onChange={(event) =>
                        updateEnvironmentVariable(
                          variable.id,
                          'value',
                          event.target.value
                        )
                      }
                      placeholder="Value"
                      aria-label="Environment variable value"
                      className="min-w-0 flex-1 rounded-xl border border-[#d8cfbf] bg-[#f3ede3]/60 px-3 py-2.5 text-sm text-gray-950 outline-none placeholder:text-gray-400 focus:border-gray-950 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                    />
                    <button
                      type="button"
                      onClick={() => removeEnvironmentVariable(variable.id)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-gray-400 transition-colors hover:bg-[#efe2d5] hover:text-[#b04f2f] dark:hover:bg-gray-800"
                      aria-label="Remove environment variable"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addEnvironmentVariable}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d8cfbf] bg-[#fffdfa] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-gray-950 transition-colors hover:bg-[#f3ede3] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              >
                <Plus className="h-3.5 w-3.5" />
                Add variable
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
