import { KMLFeatureState, KMLLayerState, KMLFeatureData } from '@mapconductor/js-kml';
export { DefaultKMLStyleProvider, KMLDefaults, KMLDocument, KMLFeatureData, KMLFeatureFingerPrint, KMLFeatureState, KMLFetchFunction, KMLGeometry, KMLHitTestResult, KMLLayerState, KMLLayerStyle, KMLLoader, KMLNetworkLink, KMLParser, KMLStyleProviderInterface, KMLTileRenderer, LonLat, argbToCss, colorAlpha, colorArgb, colorBlue, colorGreen, colorRed, colorRgb, createKMLFeature } from '@mapconductor/js-kml';
import React from 'react';

interface KMLLayerProps {
    state?: KMLLayerState;
    features?: KMLFeatureData[];
    tileSize?: number;
    trackFeatureUpdates?: boolean;
    children?: React.ReactNode;
}
declare function KMLLayer(props: KMLLayerProps): React.ReactElement | null;
interface KMLFeatureStateProps {
    state: KMLFeatureState;
    geometry?: never;
}
interface KMLFeatureParamsProps {
    state?: never;
    geometry: KMLFeatureState['geometry'];
    featureId?: string | null;
    properties?: Record<string, unknown>;
    strokeColor?: number | null;
    fillColor?: number | null;
    strokeWidth?: number | null;
    pointRadius?: number | null;
    visible?: boolean;
}
type KMLFeatureProps = KMLFeatureStateProps | KMLFeatureParamsProps;
declare function KMLFeature(props: KMLFeatureStateProps): null;
declare function KMLFeature(props: KMLFeatureParamsProps): React.ReactElement | null;
interface KMLFeaturesProps {
    states: KMLFeatureState[];
}
declare function KMLFeatures({ states }: KMLFeaturesProps): null;

export { KMLFeature, KMLFeatures, KMLLayer };
export type { KMLFeatureProps, KMLFeaturesProps, KMLLayerProps };
