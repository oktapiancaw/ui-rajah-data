import { useDnD } from "@/lib/dnd-context";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";

export default function Sidebar() {
    const [, setType] = useDnD();
    
    

    const onDragStart = (
        event: React.DragEvent<HTMLButtonElement>,
        nodeType: string
    ) => {
        setType(nodeType);
        event.dataTransfer.effectAllowed = "move";
    };
    return (

        <div className="absolute left-0 bottom-0 right-0 m-4">
          <div className="flex mb-6 items-center justify-center">
            <div className="flex space-x-4 p-2 bg-slate-300/20 rounded-lg">

              <Button
                variant={'default'} className="bg-blue-500 duration-500 text-white hover:bg-blue-600 cursor-pointer"
                onClick={() =>
                  // addNode("sourceDatabaseNode", {
                  //   name: "New Connection",
                  //   endpoint: "",
                  //   username: "",
                  //   password: "",
                  //   dataset: "dataset",
                  //   database: "",
                  //   space: "",
                  // })
                  console.log()
                } onDragStart={(event) => onDragStart(event, 'sourceDatabaseNode')} draggable
              >
                <Plus /> Source
              </Button>
              <Button
                variant={'default'} className="bg-red-600 duration-500 text-white hover:bg-red-700 cursor-pointer"
                onClick={() =>
                  // addNode("targetDatabaseNode", {
                  //   name: "New Connection",
                  //   endpoint: "",
                  //   username: "",
                  //   password: "",
                  //   dataset: "dataset",
                  //   database: "",
                  //   space: "",
                  // })
                  console.log()
                }  onDragStart={(event) => onDragStart(event, 'targetDatabaseNode')} draggable
              >
                <Plus /> Target
              </Button>
              <Button
                variant={'default'} className="bg-yellow-500 duration-500 text-slate-900 hover:text-slate-800 hover:bg-yellow-600 cursor-pointer"
                onClick={() =>
                  // addNode("brokerNode", {
                  //   name: "New Broker",
                  //   endpoint: "",
                  //   type: "kafka",
                  //   queue: "kuwewe",
                  //   routing_bind: "",
                  //   exchange: "",
                  //   vhost: "",
                  // })
                  console.log()
                } onDragStart={(event) => onDragStart(event, 'brokerNode')} draggable
              >
                <Plus /> Broker
              </Button>
              <Button
                variant={'default'} className="bg-green-700 duration-500 text-white hover:bg-green-800 cursor-pointer"
                onClick={() =>
                  // addNode("engineNode", {
                  //   name: "New Broker",
                  //   endpoint: "",
                  //   type: "kafka",
                  //   queue: "kuwewe",
                  //   routing_bind: "",
                  //   exchange: "",
                  //   vhost: "",
                  // })
                  console.log()
                } onDragStart={(event) => onDragStart(event, 'engineNode')} draggable
              >
                <Plus /> Engine
              </Button>
            </div>
          </div>
        </div>
    )
}