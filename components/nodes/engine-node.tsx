import React, { useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Input } from '../ui/input';
import { Copy, Trash2 } from 'lucide-react';
 
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from '../ui/button';

type EngineType = "bridges" | "ingestor"

interface EngineMeta  {
    name: string;
    engineType: EngineType;
    image: string;
    dataType?: string;
    batchSize?: number;
    onDelete?: () => void;
    onChange?: (nodeId: string, field: string, value: string) => void;
    onDuplicate?: (nodeId: string) => void;
}

type EngineProps = NodeProps<EngineMeta>


function EngineNode({data, isConnectable, id, selected}: EngineProps) {
    
    const [hide, setHide] = useState<boolean>(true)
    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        data.onChange?.(id, field, e.target.value);
    };
    const handleSelectChange = (field: string) => (e: string) => {
        data.onChange?.(id, field, e);
    };
    return (
        <div>
        <Handle className='py-3 px-1 bg-white! border-slate-400! border! rounded-xs!'
            type="target"
            position={Position.Left}
            isConnectable={isConnectable}
        />
        <div className={`flex flex-col pt-4 pb-6 px-4 mt-2 shadow bg-white rounded-md cursor-pointer hover:border-ring hover:ring-ring/40 hover:ring-[6px] duration-300 ${selected ? 'border-ring ring-ring/20 ring-[6px] border' : 'border border-white'} `}>
            <div className="flex mb-8 justify-between items-center">
                <div className="flex justify-center items-center space-x-2">
                    <span className='w-[12px] h-[12px] rounded-full bg-green-700'>

                    </span>
                    <h5 className='text-xs font-bold text-slate-600'>
                        Engine
                    </h5>
                </div>
                <div className="flex justify-center items-center space-x-2">
                    <button
                        onClick={() => data.onDuplicate?.(id)}
                        className="p-1 rounded hover:bg-red-100 text-slate-500 duration-200"
                        >
                        <Copy size={14} />
                    </button>
                    <button
                        onClick={() => data.onDelete?.(id)}
                        className="p-1 rounded hover:bg-red-100 text-red-500 duration-200"
                        >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>
            <div className={`grid space-y-4 ${hide ? 'hidden' : ''}`}>
                <div className="grid w-full items-center gap-2">
                    <label htmlFor="name" className='text-xs font-semibold'>Engine Name</label>
                    <Input type="text" id="name" placeholder="default" value={data.name} 
              onChange={handleChange("name")} />
                </div>
                <div className="grid w-full items-center gap-2">
                    <label htmlFor="image" className='text-xs font-semibold'>Image</label>
                    <Input type="text" id="image" placeholder="127.0.0.1:8000" value={data.image} onChange={handleChange("image")} />
                </div>

                <div className="grid w-full items-center gap-2">
                    <span className="font-semibold text-xs">
                        Engine Type
                    </span>
                    <Select
                        value={data.engineType}
                        onValueChange={handleSelectChange('engineType')}
                    >
                        <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Engine type" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectGroup>
                            <SelectItem value="bridges">Bridges</SelectItem>
                            <SelectItem value="ingestor">Ingestor</SelectItem>
                        </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                {
                    data.engineType === 'bridges'? 
                    (
                        <div className="grid w-full items-center gap-2">
                            <span className="font-semibold text-xs">
                                Payload type
                            </span>
                            <Select
                                value={data.dataType}
                                onValueChange={handleSelectChange('dataType')}
                            >
                                <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select payload type" />
                                </SelectTrigger>
                                <SelectContent>
                                <SelectGroup>
                                    <SelectItem value="raw">Raw</SelectItem>
                                    <SelectItem value="configured">Configured</SelectItem>
                                    <SelectItem value="ready">Ready</SelectItem>
                                </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                    ) : (
<>
                        <div className="grid w-full items-center gap-2">
                            <label htmlFor="batchSize" className='text-xs font-semibold'>Batch Size</label>
                            <Input type="number" id="batchSize" placeholder="100" value={data.batchSize} onChange={handleChange("batchSize")} />
                        </div>
</>
                    )
                }

            </div>
            <div className={`flex min-w-[240px] space-x-2 px-4 items-center ${hide ? '' : 'hidden'}`}>
                <input
                disabled
                    type="text"
                    value={ data.name}
                    className="text-base font-medium outline-none max-w-[240px] overflow-x-hidden bg-slate-100 dark:focus:bg-slate-900 duration-200 borderrounded px-3 py-2"
                  />
            </div>
            <div className="flex mt-8 justify-center items-center">
                <Button variant={!hide ? 'default' : 'outline'} className='w-full' onClick={() => setHide(!hide)}>
                    { hide ? 'Customize' : 'Done' }
                </Button>
            </div>
        </div>
        <Handle
        className='py-3 px-1 bg-white! border-slate-400! border! rounded-xs!'
            type="source"
            position={Position.Right}
            isConnectable={isConnectable}
        />
        </div>
    );
};

export default React.memo(EngineNode);