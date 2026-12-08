const basePath = process.env.NEXT_PUBLIC_AJ_FRONT_BASE || '';
export default {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  compiler: { styledComponents: true },
};
