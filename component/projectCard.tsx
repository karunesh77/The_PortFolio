import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface Technology {
  name: string
}

interface ProjectCardProps {
  title: string
  description: string
  technologies: Technology[]
  image: string
  buttonText?: string
  buttonHref?: string
}

export function ProjectCard({
  title,
  description,
  technologies,
  image,
  buttonText = "View Project",
  buttonHref = "#",
}: ProjectCardProps) {
  return (
    <>
    
    
    <Card className="overflow-hidden flex flex-col ">
      <div className="relative w-full h-60 overflow-hidden bg-gree">
        <img
          src={image || "/placeholder.svg"}
          alt={`Screenshot of ${title} project`}
          
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 flex-grow">
        <p className="text-sm text-muted-foreground">{description}</p>
        <div className="space-y-2">
          <h4 className="text-sm font-medium mb-5">Technologies</h4>
          <div className="flex flex-wrap gap-2 ">
            {technologies.map((tech, index) => (
              <Badge key={index} variant="outline" className="bg-muted">
                {tech.name}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-green-600  hover:bg-green-700" asChild>
          <a href={buttonHref}> {buttonText}</a>
        </Button>
      </CardFooter>
    </Card>
    </>
  )
}
