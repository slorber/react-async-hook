import { useAsync } from 'index';

export function doRequestToApi(
  apiURl: string = 'https://api.m.com/v2/graphql'
) {
  const asyncReq = useAsync(async () => (await fetch(apiURl)).json(), [], {
    executeOnReUpdate: true,
  });
  return {
    data: asyncReq.data,
    error: asyncReq.error,
    loading: asyncReq.loading,
    refetch: function() {
      try {
        return asyncReq.execute();
      } catch (e) {
        console.error('Error refetching data:', e);
      }
    },
  };
}
