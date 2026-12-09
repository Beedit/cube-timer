const isProd = process.env.NODE_ENV === "production";

const internalHost = process.env.TAURI_DEV_HOST ?? "localhost";

const nextConfig = {
    pageExtensions: ["js", "jsx", "ts", "tsx"],
    typescript: {
        ignoreBuildErrors: !isProd,
    },
    output: "export",
    images: {
        unoptimized: true,
    },
    assetPrefix: isProd ? undefined : `http://${internalHost}:3000`,

    agentRules: false,

    experimental: {
        agentUpgrade: false,
    },
};

export default nextConfig;
