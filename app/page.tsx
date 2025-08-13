"use client";

import { useState, useCallback, useEffect } from "react";
import {
  ReactFlow,
  addEdge,
  Node,
  Edge,
  Connection,
  OnSelectionChangeParams,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  OnConnect,
  useReactFlow,
  ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { v4 as uuidv4 } from "uuid";

import Menu from "@/components/menu";
import Sidebar from "@/components/sidebar";
import brokerNode from "@/components/nodes/broker-node";
import sourceDatabaseNode from "@/components/nodes/source-database-node";
import targetDatabaseNode from "@/components/nodes/target-database-node";
import FlowButtonEdge from "@/components/edges/flow-button-edge";
import { DnDProvider, useDnD } from "@/lib/dnd-context";
import engineNode from "@/components/nodes/engine-node";

const nodeTypes = {
  sourceDatabaseNode,
  targetDatabaseNode,
  brokerNode,
  engineNode
};

const edgeTypes = {
  flowButtonEdge: FlowButtonEdge,
};

type FlowProps = {
  name: string;
  creator?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

const defaultFlowProps: FlowProps = {
  name: "untitled",
  creator: "admin",
  createdAt: new Date(),
  updatedAt: new Date(),
};


const nodeDefaults: Record<keyof typeof nodeTypes, Record<string, unknown>> = {
  sourceDatabaseNode: {
    name: "New Source DB",
    endpoint: "",
    username: "",
    password: "",
    database: "",
    space: "",
    dataset: "",
  },
  targetDatabaseNode: {
    name: "New Target DB",
    endpoint: "",
    username: "",
    password: "",
    database: "",
    space: "",
    dataset: "",
  },
  brokerNode: {
    name: "New Broker",
    endpoint: "",
    type: "kafka",
    queue: "",
    routing_bind: "",
    exchange: "",
    vhost: "",
  },
  engineNode: {
    name: "Stream",
    engineType: "bridges",
    image: "stream-kafka-to-rmq:latest"
  }
};

function Home() {
  const [flowPayload, setFlowPayload] = useState(defaultFlowProps);
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [selectedNodes, setSelectedNodes] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { screenToFlowPosition } = useReactFlow();
  const [type] = useDnD();

  /** ---------- Handlers ---------- **/

  const updateFlowField = useCallback(
    <K extends keyof FlowProps>(key: K, value: FlowProps[K]) => {
      setFlowPayload((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const deleteNode = useCallback(
    (id: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
    },
    [setEdges, setNodes]
  );

  const deleteEdge = useCallback(
    (id: string) => {
      setEdges((eds) => eds.filter((e) => e.id !== id));
    },
    [setEdges]
  );

  const handleChange = useCallback(
    (nodeId: string, field: string, value: string) => {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, [field]: value } }
            : node
        )
      );
    },
    [setNodes]
  );

  const duplicateNode = useCallback(
  (nodeId: string) => {
    setNodes((nds) => {
      const nodeToCopy = nds.find((n) => n.id === nodeId);
      if (!nodeToCopy) return nds;

      // remove functions so we don't accidentally copy them twice
      const { onDelete, onChange, onDuplicate, ...restData } =
        nodeToCopy.data as Record<string, unknown>;

      const id = `node_${uuidv4()}`;
      const newNode = {
        ...nodeToCopy,
        id, 
        onDelete: () => deleteNode(id),
        onChange: handleChange,
        onDuplicate: () => duplicateNode(id),
        position: {
          x: nodeToCopy.position.x + 40, // offset a bit
          y: nodeToCopy.position.y + 40,
        },
        data: {
          ...restData,
          onDelete: () => deleteNode(id),
          onChange: handleChange,
          onDuplicate: () => duplicateNode(id),
        },
      }
      return [...nds, newNode];
    });
  },
  [deleteNode, handleChange, setNodes]
);
  const createNode = useCallback(
    (type: keyof typeof nodeTypes, customData: Record<string, unknown>, position?: { x: number; y: number }) => {
      const id = `node_${uuidv4()}`;
      const baseData = nodeDefaults[type] || {};
      return {
        id,
        type,
        data: {
          ...baseData,
          ...customData,
          onDelete: () => deleteNode(id),
          onChange: handleChange,
          onDuplicate: () => duplicateNode(id),
        },
        position: position ?? { x: Math.random() * 400, y: Math.random() * 400 },
      } as Node;
    },
    [deleteNode, duplicateNode, handleChange]
  );
  

  const onConnect: OnConnect = useCallback(
    (params: Connection) => {
      const id = `edge_${uuidv4()}`;
      setEdges((eds) =>
        addEdge(
          {
            id,
            ...params,
            type: "flowButtonEdge",
            animated: true,
            data: { onDelete: () => deleteEdge(id) },
          },
          eds
        )
      );
    },
    [setEdges, deleteEdge]
  );

  const onSelectionChange = useCallback((params: OnSelectionChangeParams) => {
    setSelectedNodes(params.nodes.map((n) => n.id));
  }, []);

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      if (!type || !(type in nodeTypes)) return;

      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY });
      setNodes((nds) => nds.concat(createNode(type as keyof typeof nodeTypes, {}, position)));
    },
    [screenToFlowPosition, type, setNodes, createNode]
  );

  const attachNodeFunctions = (nodes: Node[]) => {
    return nodes.map((node) => ({
      ...node,
      data: {
        ...node.data,
        onDelete: () => deleteNode(node.id),
        onChange: handleChange,
        onDuplicate: () => duplicateNode(node.id),
      },
    }));
  };


  const attachEdgeFunctions = (edges: Edge[]) => {
    return edges.map((edge) => ({
      ...edge,
      data: {
        ...edge.data,
        onDelete: () => deleteEdge(edge.id)
      },
    }));
  };

  const handleExport = () => {
    const json = JSON.stringify({
      ...flowPayload,
      nodes,
      edges
    }, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = flowPayload.name +  ".json";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const json = JSON.parse(content);

        if (json.nodes && json.edges) {
          setNodes(attachNodeFunctions(json.nodes as Node[]));
          setEdges(attachEdgeFunctions(json.edges as Edge[]));
          updateFlowField('name', json.name)
          updateFlowField('creator', json.creator)
          setError(null);
        } else {
          setError("Invalid file format. Missing nodes or edges.");
        }
      } catch (err) {
        setError("Error parsing JSON file.");
      }
    };
    reader.readAsText(file);
  };

  /** ---------- Initial Load ---------- **/
  useEffect(() => {
    const initialNodes = [
      createNode("brokerNode", { name: "New Broker", endpoint: "", type: "kafka", queue: "kuwewe" }, { x: 750, y: 90 }),
      createNode("brokerNode", { name: "New Broker", endpoint: "", type: "kafka", queue: "kuwewe" }, { x: 170, y: 94 }),
    ];

    const initialEdges = [
      {
        id: "edge1",
        type: "flowButtonEdge",
        source: initialNodes[1].id,
        target: initialNodes[0].id,
        animated: true,
        data: { onDelete: () => deleteEdge("edge1") },
      } as Edge,
    ];

    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [createNode, deleteEdge, setNodes, setEdges]);

  /** ---------- Delete Key Listener ---------- **/
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (["INPUT", "TEXTAREA"].includes(target.tagName) || target.isContentEditable) return;
      if ((e.key === "Delete" || e.key === "Backspace") && selectedNodes.length) {
        selectedNodes.forEach(deleteNode);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedNodes, deleteNode]);

  /** ---------- Render ---------- **/
  return (
    <div className="w-full h-full flex">
      <div className="flex w-[120px] h-full shadow-md"></div>
      <div className="relative flex flex-col w-full h-full">
        <Menu title={flowPayload.name} setTitle={(val) => updateFlowField("name", val)} handleExport={handleExport} handleImport={(e) => handleImport(e)} />
        <ReactFlow
          className="w-full"
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onSelectionChange={onSelectionChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          fitView
        >
          <Controls />
          <Background />
        </ReactFlow>
        <Sidebar />
      </div>
    </div>
  );
}

const FlowPage = () => (
  <ReactFlowProvider>
    <DnDProvider>
      <Home />
    </DnDProvider>
  </ReactFlowProvider>
);

export default FlowPage;
