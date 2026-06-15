import { useScanStore } from '@/store/scanStore';

export const useScan = () => {
  const { result, isLoading, error, scanUrl, clearResult, history, loadHistory } = useScanStore();
  return { result, isLoading, error, scanUrl, clearResult, history, loadHistory };
};
