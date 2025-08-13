import React from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { Input } from "../ui/input";
import { Copy, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface databaseNodeMeta extends Record<string, unknown> {
  name: string;
  endpoint: string;
  username?: string;
  password?: string;
  database?: string;
  space?: string;
  dataset: string;
  onDelete?: () => void;
  onChange?: (nodeId: string, field: string, value: string) => void;
  onDuplicate?: (nodeId: string) => void;
}

type TargetDatabaseProps = NodeProps<databaseNodeMeta>;

function TargetDatabaseNode({
  data,
  isConnectable,
  id,
  selected,
}: TargetDatabaseProps) {
  const handleChange =
    (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      data.onChange?.(id, field, e.target.value);
    };
  return (
    <div>
      <Handle
        className="py-3 px-1 bg-white! border-slate-400! border! rounded-xs!"
        type="target"
        position={Position.Left}
        onConnect={(params) => console.log("handle onConnect", params)}
        isConnectable={isConnectable}
      />
      <div
        className={`flex flex-col pt-4 pb-6 px-4 mt-2 shadow bg-white rounded-md cursor-pointer hover:border-ring hover:ring-ring/40 hover:ring-[6px] duration-300 ${
          selected
            ? "border-ring ring-ring/20 ring-[6px] border"
            : "border border-white"
        } `}
      >
        <div className="flex mb-8 justify-between items-center">
          <h5 className="text-xs font-bold text-slate-600">Target Database</h5>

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
        <div className="grid space-y-4">
          <div className="grid w-full max-w-sm items-center gap-2">
            <label htmlFor="name" className="text-xs font-semibold">
              Target Name
            </label>
            <Input
              type="text"
              id="name"
              placeholder="default"
              value={data.name}
              onMouseDown={(e) => e.stopPropagation()} // ✅ allow editing
              onChange={handleChange("name")}
            />
          </div>

          <Tabs defaultValue="access">
            <TabsList className="w-full mb-4">
              <TabsTrigger value="access">Access</TabsTrigger>
              <TabsTrigger value="dataset">Dataset</TabsTrigger>
            </TabsList>
            <TabsContent value="access" className="grid space-y-3">
              <div className="grid w-full max-w-sm items-center gap-2">
                <label htmlFor="endpoint" className="text-xs font-semibold">
                  Endpoint
                </label>
                <Input
                  type="text"
                  id="endpoint"
                  placeholder="127.0.0.1:8000"
                  value={data.endpoint}
                  onChange={handleChange("endpoint")}
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-2">
                <label htmlFor="username" className="text-xs font-semibold">
                  Username
                </label>
                <Input
                  type="text"
                  id="username"
                  placeholder="admin"
                  value={data.username}
                  onChange={handleChange("username")}
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-2">
                <label htmlFor="password" className="text-xs font-semibold">
                  Password
                </label>
                <Input
                  type="password"
                  id="password"
                  placeholder="rahasia"
                  value={data.password}
                  onChange={handleChange("password")}
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-2">
                <label htmlFor="database" className="text-xs font-semibold">
                  Database
                </label>
                <Input
                  type="text"
                  id="database"
                  placeholder="admin"
                  value={data.database}
                  onChange={handleChange("database")}
                />
              </div>
            </TabsContent>
            <TabsContent value="dataset" className="grid space-y-3">
              <div className="grid w-full max-w-sm items-center gap-2">
                <label htmlFor="space" className="text-xs font-semibold">
                  Space / Schema
                </label>
                <Input
                  type="text"
                  id="space"
                  placeholder="127.0.0.1:8000"
                  value={data.space}
                  onChange={handleChange("space")}
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-2">
                <label htmlFor="dataset" className="text-xs font-semibold">
                  Dataset Name
                </label>
                <Input
                  type="text"
                  id="dataset"
                  placeholder="admin"
                  value={data.dataset}
                  onChange={handleChange("dataset")}
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default React.memo(TargetDatabaseNode);
