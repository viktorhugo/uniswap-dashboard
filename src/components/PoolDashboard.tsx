'use client';

import { useEffect, useState } from 'react';
import { getPoolData } from '@/lib/subgraph-service';

export default function PoolDashboard() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [data, setData] = useState<any>(null);
    const [err, setErr] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchData = async () => {
        setIsLoading(true);
        setErr(null);
        try {
            const result = await getPoolData();
            setData(result);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (e: any) {
            setErr(e.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Colores mate y minimalistas
    const bgMain = "bg-gradient-to-br from-gray-100 via-blue-100 to-gray-200";
    const card = "bg-white/80 backdrop-blur-lg shadow-xl border border-gray-200 rounded-xl";
    const accent = "bg-blue-400";
    const textAccent = "text-blue-900";
    const textMuted = "text-gray-500";
    const metricCard = "bg-gray-50 border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow";
    const btn = "px-5 py-2 rounded-lg bg-blue-400 text-white font-semibold hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2";

    if (err) {
        return (
            <div className={`${bgMain} min-h-screen flex items-center justify-center`}>
                <div className={`${card} p-8 border-l-4 border-red-400`}>
                    <h2 className="text-2xl font-bold text-red-700 mb-2">Error al cargar datos</h2>
                    <p className="text-red-600">{err}</p>
                    <button onClick={fetchData} className={`${btn} mt-4 bg-red-600 hover:bg-red-700`}>
                        Reintentar
                    </button>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className={`${bgMain} min-h-screen flex items-center justify-center`}>
                <div className={`${card} p-8 flex flex-col items-center`}>
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-400 mb-4"></div>
                    <h2 className="text-xl font-semibold text-blue-700 mb-2">Cargando datos del pool...</h2>
                </div>
            </div>
        );
    }

    if (!data || !data.liquidityPool) {
        return (
            <div className={`${bgMain} min-h-screen flex items-center justify-center`}>
                <div className={`${card} p-8 border-l-4 border-yellow-400`}>
                    <h2 className="text-xl font-semibold text-yellow-700 mb-2">No hay datos disponibles</h2>
                    <p className="text-yellow-600">No se pudo cargar la información del pool.</p>
                    <button onClick={fetchData} className={`${btn} mt-4 bg-yellow-600 hover:bg-yellow-700`}>
                        Reintentar
                    </button>
                </div>
            </div>
        );
    }

    const pool = data.liquidityPool;

    return (
        <div className={`${bgMain} min-h-screen py-12 px-4 flex items-center justify-center`}>
            <div className={`${card} w-full max-w-3xl mx-auto`}>
                {/* Encabezado */}
                <div className={`${accent} px-8 py-6 rounded-t-xl`}>
                    <h2 className="text-3xl font-extrabold text-white drop-shadow mb-2 tracking-tight">{pool.name || 'Uniswap Pool'}</h2>
                    <p className="text-white/80 text-lg font-mono">{pool.symbol || 'N/A'}</p>
                    <p className="text-white/60 text-xs font-mono mt-2">ID: {pool.id}</p>
                </div>

                {/* Métricas principales */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 py-8">
                    <div className={`${metricCard} border-l-4 border-green-400`}>
                        <h3 className="text-sm font-medium text-green-700 mb-1">Swaps acumulados</h3>
                        <p className="text-3xl font-bold text-green-900">{pool.cumulativeSwapCount || 0}</p>
                    </div>
                    <div className={`${metricCard} border-l-4 border-blue-400`}>
                        <h3 className="text-sm font-medium text-blue-700 mb-1">Valor bloqueado (USD)</h3>
                        <p className="text-2xl font-bold text-blue-900">${parseFloat(pool.totalValueLockedUSD || '0').toLocaleString()}</p>
                    </div>
                    <div className={`${metricCard} border-l-4 border-gray-400`}>
                        <h3 className="text-sm font-medium text-gray-700 mb-1">Pool ID</h3>
                        <p className="text-xs font-mono text-gray-900 break-all">{pool.id}</p>
                    </div>
                </div>

                {/* Balances de tokens */}
                <div className="px-8 pb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Balances de tokens</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className={`${metricCard} border-l-4 border-blue-300`}>
                            <h4 className="text-sm font-medium text-blue-700 mb-2">Token 0</h4>
                            <p className="text-xl font-mono text-blue-900">{pool.inputTokenBalances?.[0] || '0'}</p>
                        </div>
                        <div className={`${metricCard} border-l-4 border-green-300`}>
                            <h4 className="text-sm font-medium text-green-700 mb-2">Token 1</h4>
                            <p className="text-xl font-mono text-green-900">{pool.inputTokenBalances?.[1] || '0'}</p>
                        </div>
                    </div>
                </div>

                {/* Botón de actualizar */}
                <div className="flex justify-end px-8 pb-8">
                    <button
                        onClick={fetchData}
                        className={btn}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Actualizando...' : 'Actualizar datos'}
                    </button>
                </div>
            </div>
        </div>
    );
}