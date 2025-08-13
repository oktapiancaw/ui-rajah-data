import React from 'react';
import {
  BaseEdge,
  EdgeLabelRenderer,
  getSmoothStepPath,
  type EdgeProps,
} from '@xyflow/react';
import { Button } from '../ui/button';
import { X } from 'lucide-react';

export default function FlowButtonEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  data,
  markerEnd,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 16, // makes corners rounder
    offset: 0,        // you can tweak offset to change curve shape
  });

  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={{...style, 
          stroke: "#3b82f6", // blue
          strokeWidth: 2,
          zIndex: 10, // floats above nodes
          pointerEvents: "stroke", // allow clicks on the path itself
          }} onClick={() => data.onDelete?.(id)}  />
      < EdgeLabelRenderer>
      <div
        className="absolute z-20 bg-slate-200 shadow rounded-full"
        onClick={() => data.onDelete?.(id)}
        style={{
          transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
          pointerEvents: 'all',
        }}
      >
        <Button className="w-[32px] h-[32px] hover:bg-slate-400 rounded-full duration-400 bg-slate-200">
          <X className='text-slate-900' />
        </Button>
      </div>
    </EdgeLabelRenderer>
    </>
  );
}
